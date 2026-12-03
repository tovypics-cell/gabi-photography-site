#!/bin/bash
# Weekly content loop for tovyphotography.com.
#
# Writes the next "queued" page from content/queue.json on a content/<slug> branch,
# opens a pull request, and texts Gabi the link. It never deploys and never pushes
# to main. Publishing is a human merging the PR.
#
# Usage:
#   scripts/weekly-page.sh              normal run (launchd, Mon, Wed and Thu 8:00)
#   scripts/weekly-page.sh --dry-run    full run, but the queue item stays "queued"
#                                       and the PR is a draft on a --dry-run- branch
#   scripts/weekly-page.sh --base BR    start from branch BR instead of main
#   scripts/weekly-page.sh --check      health check only: sync, pricing check, pick the next
#                                       item and build main. Writes nothing, opens no PR.
#
# Mondays take the first queued rewrite (improve a page that already exists), Thursdays the
# first queued new page. Wednesdays (since 2026-11-15) take the next item in queue order that
# is not a town page (no rewrite-location-* and no new location), so the queue's priority order
# moves faster while look-alike town pages stay at about one a week. Each day falls back to
# queue order when nothing of its kind is available. Other days use plain queue order.
# TOVY_PREFER=rewrite|new|priority|none overrides.
#
# Runs from its own clone (~/.tovy-loop/site since 2026-10-25) that no Claude session uses,
# so other work never leaves it on the wrong branch or with stray files.
#
# Runs on Omer's Mac mini (OpenSEO available) since 2026-09-22. It can also run on Gabi's
# MacBook; only one machine should have the launchd agent loaded at a time.
#
# Local settings (not in git): ~/.config/tovy-weekly/env
#   AUTO_MERGE=1                    merge each page's PR as soon as it is opened (this publishes it)
#   GABI_GITHUB=tovypics-cell       GitHub handle mentioned on each merged PR so GitHub emails her (default)
#   TELEGRAM_CHAT_ID=... and TELEGRAM_BOT_TOKEN=... (or TELEGRAM_BOT_TOKEN_JSON=/path/to/openclaw.json)
#   IMESSAGE_TO=...                 phone number or Apple ID email to text (fallback channel)
#   CLAUDE_CODE_OAUTH_TOKEN=...     from `claude setup-token`, so launchd can run claude
#   CLAUDE_BIN=... / GH_BIN=...     optional overrides
set -euo pipefail

# Run from a temp copy: this script lives in the repo and `git checkout` below can
# rewrite it on disk while bash is still reading it.
if [ -z "${TOVY_WEEKLY_COPY:-}" ]; then
  export TOVY_REPO="${TOVY_REPO:-$(cd "$(dirname "$0")/.." && pwd)}"
  src="$(cd "$(dirname "$0")" && pwd)/$(basename "$0")"
  tmpdir="$(mktemp -d "${TMPDIR:-/tmp}/tovy-weekly.XXXXXX")"
  cp "$src" "$tmpdir/weekly-page.sh"
  TOVY_WEEKLY_COPY="$tmpdir" exec /bin/bash "$tmpdir/weekly-page.sh" "$@"
fi

# The repo is wherever this script lives (Gabi's MacBook or Omer's Mac mini). Override with TOVY_REPO.
REPO="${TOVY_REPO:?TOVY_REPO not set}"
GH_REPO="tovypics-cell/gabi-photography-site"
CONFIG="${TOVY_WEEKLY_CONFIG:-$HOME/.config/tovy-weekly/env}"
QUEUE="content/queue.json"
PROMPT_FILE="scripts/weekly-page-prompt.md"
RUN_DIR=".content-run"
LOCK="$HOME/.cache/tovy-weekly-page.lock"
export PATH="$HOME/.local/node/bin:$HOME/.local/bin:$HOME/.npm-global/bin:/opt/homebrew/bin:/usr/local/bin:/usr/bin:/bin:/usr/sbin:/sbin"

DRY_RUN=0
CHECK=0
BASE="main"
while [ $# -gt 0 ]; do
  case "$1" in
    --dry-run) DRY_RUN=1 ;;
    --check) CHECK=1 ;;
    --base) BASE="${2:?--base needs a branch}"; shift ;;
    -h|--help) sed -n '2,20p' "$0"; exit 0 ;;
    *) echo "unknown option: $1" >&2; exit 2 ;;
  esac
  shift
done

log() { printf '[%s] %s\n' "$(date '+%Y-%m-%d %H:%M:%S')" "$*"; }

# shellcheck disable=SC1090
[ -f "$CONFIG" ] && set -a && . "$CONFIG" && set +a

# Tell Gabi by email without any mail credentials: a comment on the merged PR that mentions her
# GitHub account. GitHub emails mentions to the account's address (tovypics-cell is Gabi's).
# GABI_GITHUB in the config file overrides the handle; set it empty to skip.
email_gabi() {
  local pr_number="$1" body="$2"
  local handle="${GABI_GITHUB-tovypics-cell}"
  if [ -z "$handle" ]; then
    log "GABI_GITHUB is empty, skipping Gabi's notification"
    return 0
  fi
  if "$GH_BIN" pr comment "$pr_number" --repo "$GH_REPO" --body "@${handle} ${body}" >/dev/null 2>&1; then
    log "notified @$handle on PR #$pr_number (GitHub emails the mention)"
  else
    log "could not post the notification comment on PR #$pr_number"
  fi
}

notify() {
  local msg="$1"
  # Telegram (set TELEGRAM_CHAT_ID plus TELEGRAM_BOT_TOKEN, or TELEGRAM_BOT_TOKEN_JSON pointing at a
  # JSON file whose .channels.telegram.botToken holds the token, in the config file).
  if [ -n "${TELEGRAM_CHAT_ID:-}" ]; then
    local token="${TELEGRAM_BOT_TOKEN:-}"
    if [ -z "$token" ] && [ -n "${TELEGRAM_BOT_TOKEN_JSON:-}" ] && [ -r "$TELEGRAM_BOT_TOKEN_JSON" ]; then
      token="$(jq -r '.channels.telegram.botToken // empty' "$TELEGRAM_BOT_TOKEN_JSON" 2>/dev/null || true)"
    fi
    if [ -n "$token" ]; then
      curl -s -m 20 -o /dev/null --data-urlencode "chat_id=$TELEGRAM_CHAT_ID" --data-urlencode "text=$msg" \
        --data-urlencode "disable_web_page_preview=true" "https://api.telegram.org/bot$token/sendMessage" \
        || log "Telegram send failed"
      return 0
    fi
    log "TELEGRAM_CHAT_ID set but no bot token found, skipping Telegram"
  fi
  if [ -z "${IMESSAGE_TO:-}" ]; then
    log "no notification channel configured (Telegram or iMessage), skipping: $msg"
    return 0
  fi
  /usr/bin/osascript - "$IMESSAGE_TO" "$msg" <<'OSA' >/dev/null || log "iMessage send failed"
on run argv
  set theTarget to item 1 of argv
  set theText to item 2 of argv
  tell application "Messages"
    set svc to 1st account whose service type = iMessage
    send theText to participant theTarget of svc
  end tell
end run
OSA
}

STAGE="startup"
finish() {
  local code=$?
  rm -rf "$LOCK" "${TOVY_WEEKLY_COPY:-/nonexistent}"
  if [ "$code" -ne 0 ]; then
    # leave the checkout the way a person expects it: on the base branch, queue file clean
    if [ -d "${REPO:-}/.git" ]; then
      (cd "$REPO" && git checkout -q -- "$QUEUE" 2>/dev/null; git checkout -q "${BASE:-main}" 2>/dev/null) || true
    fi
    log "FAILED during: $STAGE (exit $code)"
    notify "Tovy weekly page FAILED during $STAGE. Log: ~/Library/Logs/tovy-weekly-page.log"
  fi
}
die() { log "ERROR: $*"; exit 1; }

# ---------- preflight ----------
mkdir -p "$(dirname "$LOCK")"
mkdir "$LOCK" 2>/dev/null || { log "another run is in progress ($LOCK), exiting"; exit 0; }
trap finish EXIT

log "==== weekly page run (dry_run=$DRY_RUN check=$CHECK base=$BASE) ===="
STAGE="preflight"
if [ -z "${CLAUDE_BIN:-}" ]; then
  CLAUDE_BIN="$(ls -d "$HOME/Library/Application Support/Claude/claude-code/"*/claude.app/Contents/MacOS/claude 2>/dev/null | sort -V | tail -1 || true)"
  [ -n "$CLAUDE_BIN" ] || CLAUDE_BIN="$(command -v claude || true)"
fi
[ -x "${CLAUDE_BIN:-}" ] || die "claude CLI not found (set CLAUDE_BIN in $CONFIG)"
GH_BIN="${GH_BIN:-$(command -v gh || true)}"
[ -x "${GH_BIN:-}" ] || die "gh (GitHub CLI) not found (install it, then run: gh auth login)"
"$GH_BIN" auth status >/dev/null 2>&1 || die "gh is not logged in (run: gh auth login)"
export GH_BIN GH_REPO
command -v jq >/dev/null || die "jq not found"
log "claude: $CLAUDE_BIN"

cd "$REPO"
# content/queue.json is rewritten by mark-published.sh on every run; a failed earlier run can
# leave it modified. It is regenerated below, so discard that change. Anything else is a person's work.
if [ -n "$(git status --porcelain -- "$QUEUE")" ] && [ -z "$(git status --porcelain | grep -v " $QUEUE\$")" ]; then
  git checkout -q -- "$QUEUE"
  log "discarded a leftover uncommitted $QUEUE from a previous run"
fi
# Self-repair: this clone belongs to the loop, so anything uncommitted here is debris from a
# crashed run. Keep it in a stash (never delete it), then carry on from a clean tree.
if [ -n "$(git status --porcelain)" ]; then
  git stash push -q -u -m "loop preflight $(date '+%Y-%m-%d %H:%M') on $(git branch --show-current)"
  log "working tree was not clean; stashed it (git stash list) and continuing"
  notify "Tovy weekly page: found leftover changes in the loop folder and stashed them before running. Nothing was lost; see git stash list in $REPO."
fi

# ---------- sync base ----------
STAGE="git sync"
git fetch -q origin "$BASE"
# Local main should never carry its own commits. If it does, keep them on a dated branch,
# then reset main to GitHub so a stuck checkout can never block a run.
if [ -n "$(git rev-list "origin/$BASE..$BASE" 2>/dev/null)" ]; then
  keep="$BASE--local-$(date +%Y%m%d%H%M)"
  git branch -q "$keep" "$BASE"
  log "local $BASE had commits not on GitHub; kept them on $keep"
fi
git checkout -q -B "$BASE" "origin/$BASE"
[ -f "$QUEUE" ] && [ -f "$PROMPT_FILE" ] || die "$QUEUE or $PROMPT_FILE missing on $BASE"
BASE_SHA_REMOTE="$(git rev-parse "origin/$BASE")"

# ---------- pricing consistency on main ----------
# Every price, session length and image count must match the pricing page. Gabi edits
# prices directly, so main can drift between runs: tell Omer, then keep going.
STAGE="pricing check"
MAIN_PRICING_OK=1
pricing_out="$(node scripts/check-pricing.mjs 2>&1)" || {
  MAIN_PRICING_OK=0
  log "pricing check fails on $BASE:"; printf '%s\n' "$pricing_out"
  notify "Tovy site: prices on some pages no longer match the pricing page. Fix with npm run check:pricing.
$(printf '%s' "$pricing_out" | head -c 3000)"
}

# ---------- mark merged pages as published ----------
STAGE="mark-published"
/bin/bash scripts/mark-published.sh

# ---------- pick the item ----------
STAGE="pick item"
# Queue status only reaches main through a merged PR, so an item that already has a
# content/<slug> branch on GitHub is in review even if main still says "queued". Skip those.
existing_branches="$(git ls-remote --heads origin 'refs/heads/content/*' | awk '{print $2}' | sed 's|refs/heads/content/||' | sed 's/--dry-run-.*$//' | sort -u)"
# Items the writer blocked on an earlier run (missing sources, cannibalization) are kept locally so
# they are not retried every run. A person clears them by editing the queue and deleting the entry.
BLOCKED_FILE="${TOVY_BLOCKED_FILE:-$HOME/.config/tovy-weekly/blocked.json}"
[ -f "$BLOCKED_FILE" ] || echo '{}' > "$BLOCKED_FILE"
blocked_slugs="$(jq -r 'keys[]' "$BLOCKED_FILE" 2>/dev/null || true)"
# Proof gates: an item's "gate" is a case-insensitive regex that must match src/lib/gallery-data.ts.
gate_failed=""
for slug in $(jq -r '.items[] | select(.status == "queued") | select(.gate != null) | .slug' "$QUEUE"); do
  gate="$(jq -r --arg s "$slug" '.items[] | select(.slug == $s) | .gate' "$QUEUE")"
  grep -E '^\s*(slug|title|category|description):' src/lib/gallery-data.ts | grep -qiE -- "$gate" || gate_failed="$gate_failed $slug"
done
[ -n "$gate_failed" ] && log "gate not met (no matching gallery yet):$gate_failed"
skip_all="$(printf '%s\n%s\n%s\n' "$existing_branches" "$blocked_slugs" "$(echo $gate_failed | tr ' ' '\n')")"
case "${TOVY_PREFER:-$(date +%u)}" in
  rewrite|1) PREFER="rewrite" ;;
  new|4)     PREFER="new" ;;
  priority|3) PREFER="priority" ;;
  *)         PREFER="none" ;;
esac
item="$(jq -c --arg skip "$skip_all" --arg prefer "$PREFER" '
  ($skip | split("\n") | map(select(length > 0))) as $s
  | [.items[] | select(.status == "queued") | select((.slug as $x | $s | index($x)) == null)] as $q
  | (if $prefer == "rewrite" then [$q[] | select(.type == "rewrite")]
     elif $prefer == "new" then [$q[] | select(.type != "rewrite")]
     elif $prefer == "priority" then [$q[] | select((.slug | startswith("rewrite-location-")) | not) | select(.type != "location")]
     else [] end) as $p
  | ($p[0] // $q[0]) // empty' "$QUEUE")"
log "today's preference: $PREFER"
skipped="$(jq -r --arg skip "$existing_branches" '
  ($skip | split("\n") | map(select(length > 0))) as $s
  | [.items[] | select(.status == "queued") | select((.slug as $x | $s | index($x)) != null) | .slug] | join(", ")' "$QUEUE")"
[ -n "$skipped" ] && log "skipping items that already have an open branch (awaiting merge): $skipped"
if [ -z "$item" ]; then
  git checkout -q -- "$QUEUE"
  log "no queued items, nothing to do"
  notify "Tovy weekly page: the content queue is empty. Add pages to content/queue.json."
  exit 0
fi
SLUG="$(jq -r .slug <<<"$item")"
TYPE="$(jq -r .type <<<"$item")"
KEYWORD="$(jq -r .primaryKeyword <<<"$item")"
SOURCE_DRAFT="$(jq -r '.sourceDraft // "null"' <<<"$item")"
log "item: $SLUG ($TYPE) keyword=\"$KEYWORD\" draft=$SOURCE_DRAFT"

if [ "$CHECK" = 1 ]; then
  STAGE="check build"
  git checkout -q -- "$QUEUE"
  mkdir -p "$RUN_DIR"   # gitignored, so the check leaves the tree clean
  if ! npm run build > "$RUN_DIR/check-build.log" 2>&1; then
    log "check: build failed once; retrying in 60s"
    sleep 60
    npm run build > "$RUN_DIR/check-build.log" 2>&1 || die "check: npm run build fails on $BASE (see $REPO/$RUN_DIR/check-build.log)"
  fi
  log "check OK: on $BASE at $(git rev-parse --short HEAD), next item $SLUG, build passes"
  exit 0
fi

if [ "$DRY_RUN" = 1 ]; then
  BRANCH="content/$SLUG--dry-run-$(date +%Y%m%d%H%M)"
else
  BRANCH="content/$SLUG"
fi
if git ls-remote --exit-code --heads origin "$BRANCH" >/dev/null 2>&1; then
  die "branch $BRANCH already exists on GitHub (should have been skipped). Merge or close its PR and delete the branch."
fi

# A failed earlier run can leave the branch behind locally (it never reached GitHub, see the
# check above). Keep its work under a dated name instead of dying on "branch already exists".
if git show-ref --verify --quiet "refs/heads/$BRANCH"; then
  stale="$BRANCH--failed-$(date +%Y%m%d%H%M)"
  git branch -q -m "$BRANCH" "$stale"
  log "local branch $BRANCH was left by a failed run; kept it as $stale and starting fresh"
fi
git checkout -q -b "$BRANCH"
if ! git diff --quiet -- "$QUEUE"; then
  git commit -q -m "Queue: mark merged content pages as published" -- "$QUEUE"
  log "committed published-status updates"
fi
START_SHA="$(git rev-parse HEAD)"

# ---------- write the page with claude ----------
STAGE="claude"
rm -rf "$RUN_DIR" && mkdir -p "$RUN_DIR"
SUMMARY="$RUN_DIR/summary.json"
{
  cat "$PROMPT_FILE"
  printf '\n\n## Run parameters\n\n'
  printf -- '- SLUG: %s\n- TYPE: %s\n- PRIMARY_KEYWORD: %s\n- SOURCE_DRAFT: %s\n' "$SLUG" "$TYPE" "$KEYWORD" "$SOURCE_DRAFT"
  printf -- '- TARGET: %s\n' "$(jq -c '.target // null' <<<"$item")"
  printf -- '- DRY_RUN: %s\n- TODAY: %s\n- SUMMARY_PATH: %s\n' "$DRY_RUN" "$(date +%Y-%m-%d)" "$SUMMARY"
} > "$RUN_DIR/prompt.md"

log "running claude (transcript: $REPO/$RUN_DIR/claude.log)"
"$CLAUDE_BIN" -p \
  --permission-mode acceptEdits \
  --allowedTools "Read,Edit,Write,WebSearch,WebFetch,Bash(git *),Bash(npm run build),Bash(npm run check:pricing),Bash(npm run check:headings),mcp__openseo__get_keyword_metrics,mcp__openseo__get_serp_results,mcp__openseo__get_project_context,mcp__openseo__get_ai_visibility_results,mcp__openseo__get_ai_visibility_answer" \
  --max-turns 120 \
  < "$RUN_DIR/prompt.md" > "$RUN_DIR/claude.log" 2>&1 \
  || die "claude exited with an error (see $RUN_DIR/claude.log)"

# ---------- verify what claude did ----------
STAGE="verify"
[ "$(git rev-parse "origin/$BASE")" = "$BASE_SHA_REMOTE" ] && \
  [ "$(git ls-remote origin "refs/heads/$BASE" | cut -f1)" = "$BASE_SHA_REMOTE" ] \
  || die "origin/$BASE moved during the run. Check GitHub before doing anything else."
[ "$(git branch --show-current)" = "$BRANCH" ] || die "claude left the branch (now on $(git branch --show-current))"
[ -f "$SUMMARY" ] && jq -e . "$SUMMARY" >/dev/null || die "claude did not write a valid $SUMMARY"
STATUS="$(jq -r .status "$SUMMARY")"
if [ "$STATUS" != "ok" ]; then
  REASON="$(jq -r .reason "$SUMMARY")"
  [ -z "$(git status --porcelain)" ] || die "blocked ($REASON) and left uncommitted changes on $BRANCH"
  git checkout -q "$BASE"
  git branch -q -D "$BRANCH"
  tmpb="$(mktemp)"; jq --arg s "$SLUG" --arg r "$REASON" --arg d "$(date +%Y-%m-%d)" '. + {($s): {reason: $r, date: $d}}' "$BLOCKED_FILE" > "$tmpb" && mv "$tmpb" "$BLOCKED_FILE"
  log "blocked: $REASON (recorded in $BLOCKED_FILE; later runs skip it)"
  notify "Tovy weekly page skipped $SLUG: $REASON. Later runs move past it. Fix the item in content/queue.json and remove it from $BLOCKED_FILE to retry."
  exit 0
fi
[ -z "$(git status --porcelain)" ] || die "claude left uncommitted changes on $BRANCH"
[ "$(git rev-list --count "$START_SHA..HEAD")" -ge 1 ] || die "claude reported ok but made no commit"

if git diff "$BASE...HEAD" -U0 -- src content | grep '^+' | grep -v '^+++' | grep -q $'\xe2\x80\x94'; then
  die "new content contains an em dash (brand rule). Fix on $BRANCH, then open the PR by hand."
fi

# Travel fees are Gabi's call (rule set 2026-11-13): new copy may never promise that a town,
# distance or session has no travel fee or that travel is included.
if git diff "$BASE...HEAD" -U0 -- src | grep '^+' | grep -v '^+++' \
  | grep -qiE 'no travel fee|never a travel fee|without a travel fee|no-fee radius|free travel|travel (fee )?is (free|included|waived)|include[sd]? travel|miles (of [a-z ]+ )?(are|is) included|travel fee (applies|is charged|will apply)|within [0-9]+ miles|[0-9]+[- ]mile radius'; then
  die "new content makes a travel-fee claim (brand rule: travel fees are Gabi's call; only her one sentence is allowed). Fix on $BRANCH, then open the PR by hand."
fi

if ! node scripts/check-pricing.mjs > "$RUN_DIR/pricing.log" 2>&1; then
  if [ "$MAIN_PRICING_OK" = 1 ]; then
    die "new content does not match the pricing page (see $RUN_DIR/pricing.log). Fix on $BRANCH, then open the PR by hand."
  fi
  log "pricing check still failing, as it was on $BASE before this run (already reported)"
fi

if ! node scripts/check-headings.mjs > "$RUN_DIR/headings.log" 2>&1; then
  die "heading levels skip in a blog post (see $RUN_DIR/headings.log). Fix on $BRANCH, then open the PR by hand."
fi

log "verifying build"
# next/font downloads Google Fonts during the build, and a network blip fails the whole build
# (2026-10-19). Retry once before giving up.
if ! npm run build > "$RUN_DIR/build.log" 2>&1; then
  log "build failed; retrying once in 60s (see $RUN_DIR/build.log)"
  sleep 60
  npm run build > "$RUN_DIR/build.log" 2>&1 || die "npm run build fails on $BRANCH (see $RUN_DIR/build.log)"
fi

want_status="in_review"; [ "$DRY_RUN" = 1 ] && want_status="queued"
tmp="$(mktemp)"
jq --arg s "$SLUG" --arg st "$want_status" --arg br "$BRANCH" --arg d "$(date +%Y-%m-%d)" '
  .items |= map(if .slug == $s then
    (. + {status: $st, updatedAt: $d})
    | if $st == "queued" then . else . + {branch: $br} end
  else . end)' "$QUEUE" > "$tmp"
if [ "$DRY_RUN" = 1 ]; then
  # dry run: put this item back exactly as it was on the base branch
  jq --arg s "$SLUG" --slurpfile base <(git show "$BASE:$QUEUE") '
    .items |= map(if .slug == $s then ($base[0].items[] | select(.slug == $s)) else . end)' "$QUEUE" > "$tmp"
fi
if ! cmp -s "$tmp" "$QUEUE"; then
  mv "$tmp" "$QUEUE"
  git commit -q -m "Queue: set $SLUG to $want_status" -- "$QUEUE"
else
  rm -f "$tmp"
fi

# ---------- push + PR ----------
STAGE="push"
git push -q -u origin "$BRANCH"

STAGE="pull request"
TITLE="$(jq -r .title "$SUMMARY")"
URL_PATH="$(jq -r .url "$SUMMARY")"
if [ "$TYPE" = "rewrite" ]; then PR_TITLE="Rewrite: $TITLE"; else PR_TITLE="New $TYPE page: $TITLE"; fi
[ "$DRY_RUN" = 1 ] && PR_TITLE="[DRY RUN] $PR_TITLE"
{
  [ "$DRY_RUN" = 1 ] && printf '> **Dry run.** The queue item stays `queued`. Merging publishes the page and the next weekly run will mark it published. Close it instead if you only wanted to preview.\n\n'
  printf '**Primary keyword:** %s\n\n' "$KEYWORD"
  if [ "$TYPE" = "rewrite" ]; then
    printf '**Rewritten page:** `%s` (in `%s`). Same URL, same design, sharper copy and metadata.\n\n' "$URL_PATH" "$(jq -r .dataFile "$SUMMARY")"
  else
    printf '**New page:** `%s` (%s, in `%s`)\n\n' "$URL_PATH" "$TYPE" "$(jq -r .dataFile "$SUMMARY")"
  fi
  printf '**Vercel preview:** _paste preview URL here_\n\n'
  printf '### Pages it links to\n'
  jq -r '.linksTo[]? | "- `\(.)`"' "$SUMMARY"
  printf '\n### Pages that now link to it\n'
  jq -r '.linkedFrom[]? | "- `\(.page)` (\(.file))"' "$SUMMARY"
  if [ "$(jq '.sources | length' "$SUMMARY")" -gt 0 ]; then
    printf '\n### Cost sources quoted\n'
    jq -r '.sources[] | "- [\(.name)](\(.url))"' "$SUMMARY"
  fi
  printf '\n### Images used\n'
  jq -r '.images[]? | "- `\(.)`"' "$SUMMARY"
  notes="$(jq -r '.notes // ""' "$SUMMARY")"
  [ -n "$notes" ] && printf '\n### Notes from the writer\n%s\n' "$notes"
  printf '\n### Before merging\n- [ ] Read it out loud once. Does it sound like me?\n- [ ] Every number is from my pricing or a linked source\n- [ ] It only claims places I have really shot\n- [ ] The photos fit the topic\n'
  printf '\nMerging is the publish step. Nothing here was deployed.\n\n🤖 Generated with [Claude Code](https://claude.com/claude-code)\n'
} > "$RUN_DIR/pr-body.md"

draft=(); [ "$DRY_RUN" = 1 ] && draft=(--draft)
PR_URL="$("$GH_BIN" pr create --repo "$GH_REPO" --base "$BASE" --head "$BRANCH" \
  --title "$PR_TITLE" --body-file "$RUN_DIR/pr-body.md" ${draft[@]+"${draft[@]}"})"
PR_NUMBER="${PR_URL##*/}"
log "opened $PR_URL"

if [ "$DRY_RUN" = 0 ]; then
  STAGE="record PR number"
  tmp="$(mktemp)"
  jq --arg s "$SLUG" --argjson n "$PR_NUMBER" '.items |= map(if .slug == $s then . + {pr: $n} else . end)' "$QUEUE" > "$tmp"
  mv "$tmp" "$QUEUE"
  git commit -q -m "Queue: $SLUG is in review as PR #$PR_NUMBER" -- "$QUEUE"
  git push -q origin "$BRANCH"
fi

# ---------- publish ----------
# AUTO_MERGE=1 in the config file: the PR is merged right away. The build already passed and
# the writer's rules were applied, and merging main is what deploys the page. Set AUTO_MERGE=0
# to go back to a person merging each PR.
MERGED=0
if [ "$DRY_RUN" = 0 ] && [ "${AUTO_MERGE:-0}" = "1" ]; then
  STAGE="publish"
  # GitHub needs a few seconds after a push to compute mergeability, so retry with a short wait.
  merge_err=""
  for attempt in 1 2 3 4 5 6; do
    sleep 10
    if merge_err="$("$GH_BIN" pr merge "$PR_NUMBER" --repo "$GH_REPO" --merge --delete-branch 2>&1 >/dev/null)"; then
      MERGED=1
      log "merged PR #$PR_NUMBER on attempt $attempt; Vercel is deploying main"
      break
    fi
    log "merge attempt $attempt failed: ${merge_err//$'\n'/ }"
  done
  [ "$MERGED" = 1 ] || log "could not merge PR #$PR_NUMBER automatically; it stays open for a person"
fi

# ---------- tell Omer and Gabi ----------
STAGE="notify"
prefix=""; [ "$DRY_RUN" = 1 ] && prefix="[Dry run] "
writer_notes="$(jq -r '.notes // ""' "$SUMMARY")"
LIVE_URL="https://tovyphotography.com${URL_PATH}"
if [ "$MERGED" = 1 ]; then
  notify "${prefix}Published: $TITLE
Keyword: $KEYWORD
Live in about 2 minutes: $LIVE_URL
PR: $PR_URL${writer_notes:+
Note from the writer: $writer_notes}"
  email_gabi "$PR_NUMBER" "a new page is live on your site: **$TITLE**

$LIVE_URL

It should be visible within a couple of minutes. Read it when you have a moment and tell Omer about anything you want changed.${writer_notes:+

Note from the writer: $writer_notes}

Written for the search: $KEYWORD"
else
  notify "${prefix}New page ready to review: $TITLE
Keyword: $KEYWORD
$PR_URL"
fi

git checkout -q "$BASE"

# Ask Bing (which also feeds ChatGPT search and Copilot) to crawl the new page once Vercel has
# deployed it. Runs in the foreground: launchd kills background children when this script exits,
# which silently dropped every ping before. Not fatal.
if [ "$MERGED" = 1 ]; then
  STAGE="indexnow"
  sleep 120
  if node scripts/indexnow.mjs "$LIVE_URL" "https://tovyphotography.com/sitemap.xml" >> "$RUN_DIR/indexnow.log" 2>&1; then
    log "$(tail -n 1 "$RUN_DIR/indexnow.log")"
  else
    log "IndexNow ping failed, not fatal (see .content-run/indexnow.log)"
  fi
fi

log "done: $PR_URL"
