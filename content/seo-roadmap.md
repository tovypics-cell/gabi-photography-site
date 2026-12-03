# Tovy Photography SEO Roadmap

Written 2026-09-29 from OpenSEO keyword metrics and live search results; trimmed the same day to the work Gabi actually does. Updated 2026-11-05 with the 2026-11-02 SEO and AI search audit, the first OpenSEO AI answers baseline (2026-11-04) and the two rank trackers. Volumes are national monthly searches unless the phrase names a place; Chicago is roughly 2 to 3 percent of a national figure. This is the order the weekly content loop follows: `content/queue.json` is sequenced to match it, and the runner skips any item whose proof gate is not met. `content/seo-plan.md` holds the original 50-page list and the ground rules; this file says what gets built when, and why.

## The rule that shapes everything

Every page is built from sessions Gabi has already photographed and the questions her clients already ask. Nothing is written for a market she is not in. Weddings, senior portraits, sweet 16, quinceañera, gender reveal, twins and Fresh 48 were considered and left off: the demand exists, but she has no proof and it is not her business. If she ever photographs one and wants that work, it goes back on the roadmap then, not before.

What she does: family, newborn, maternity, milestones and birthdays, mini sessions, engagement and proposal, Bar and Bat Mitzvah and the Jewish life-cycle celebrations around them. Where: Skokie and the nearby North Shore towns (travel fees are Gabi's call per booking; never state a radius). Who books her: North Shore parents, many from the Skokie Jewish community, from pregnancy through the first years and on to the mitzvah.

## Where things stand (2026-11-05)

| Signal | Now | Note |
|---|---|---|
| Search Console, Oct 3 to 31 | 48 clicks, about 1,680 impressions | Impressions up 39% week over week in the 11-01 review |
| Rank tracker, Chicago (30 keywords) | 0 in the top 10, 1 in the top 40 | 11-01 |
| Rank tracker, Skokie (26 keywords) | 2 in the top 10, 4 in the top 40, of 15 checked | 11 not checked because of data provider errors |
| Maps grid, 25 points around Skokie | 0 of 25 for "family photographer", 0 of 25 for "newborn photographer" | She shows only when the search names Skokie |
| Business Profile | Unverified, no public photos, 5 reviews | Listings above her have 20 to 110 reviews |
| Real referring domains | 0 | All 25 recorded are spam |
| Directory listings | None found | Yelp, Thumbtack, Facebook Page, Apple, Bing Places, Nextdoor |
| Bing | 0 pages on 10-22, no Webmaster Tools | IndexNow pings on every publish since 10-30 |
| AI answers (OpenSEO tracker, 20 questions in 4 engines, 11-04) | 74 of 80 answered; Tovy named in 22, site cited in 27 | Named by Gemini 11, ChatGPT 8, AI Overviews 2, Perplexity 1 |

## What the new data changed

1. **The site is not the bottleneck.** 61 pages, 0 audit errors, and the on-site misses from the 11-02 audit shipped in PR #52 (share images, one business record in the markup, blog photos, "Prices current as of"). What caps Maps, Google and AI answers is off the site: the unverified Business Profile, 5 reviews, no listings and no real links. Phase 0 now leads with those.
2. **Verification comes before the pin.** The Chicago West Side map point is most likely a side effect of the unverified profile, not a pin someone set wrong. Gabi's verification video is the first step; the map point, photos, services, posts and Bing Places all follow it.
3. **AI answers cite single-town pages and pricing pages.** For town questions, the engines that skip Tovy cite other photographers' pages whose title and first sentence say "newborn photographer in Wilmette" and the like. For cost questions they cite photographers' own pricing pages and Thumbtack, not blog cost guides; no engine named Tovy for "how much do family photos cost in Chicago". Town rewrites now open with a two-sentence answer to the town question, and /sessions gets the same treatment (`rewrite-sessions-pricing`).
4. **AI answers lean on the same outside pages.** The most cited outside sources on 11-04 were a competitor's press release on apnews.com (9 answers) and Chicago North Shore Moms' photographer resources page (8). On 11-02 Perplexity cited Thumbtack in 9 of 20 answers and Yelp in 6, plus the NAPCP directory, the Skokie Chamber directory, benable and PartySlate (Bar Mitzvah). Getting onto these is now a Phase 0 item, ahead of link outreach.
5. **ChatGPT still quotes old prices.** Four price sets in six weeks; on 11-02 ChatGPT repeated the September prices in several answers. Prices hold at the current packages through at least January.
6. **Google gives the Skokie searches to the homepage.** The homepage ranks #1 to #3 for "newborn photographer skokie" and "family photographer skokie"; the session pages titled for Skokie sit at 20 to 30 or do not show. No queued item asks a page to take those searches from the homepage. The session page titles are an open decision (below).
7. **Bar Mitzvah is under-served on Google.** ChatGPT listed Tovy first for "Bar Mitzvah photographer in Skokie" on 11-02, but the Bar Mitzvah page had no Google impressions in the 28 days to 11-02. Spring mitzvahs book in winter, so its rewrite moves up to about 11-30.
8. **The Skokie rank tracker is unreliable.** 16 of 26 keywords failed on 10-30 and 11 on 11-01, and a failed keyword can keep the previous week's position. The weekly review marks those "not checked" and never counts them as held or dropped.
9. **Gemini names Tovy most and Perplexity almost never.** The cause is unclear. Perplexity cites directories and other photographers' town pages and session stories, so listings (Phase 0) and gallery stories (Phase 4) are the levers to watch on the monthly check.

## Demand by vertical (monthly searches; place-named phrases are already local)

| Vertical | Head terms | Proof today |
|---|---|---|
| Family, newborn, maternity | family photographer near me 3,600; newborn photographer near me 6,600; maternity photographer near me 9,900; chicago maternity photographer 1,600; chicago newborn photographer 320 | Strong for family and newborn: five galleries. Maternity: offered (confirmed 2026-11-15) and photographed in River North, Skokie and Evanston, but no gallery on the site yet; the pages go ahead without one |
| Milestones and birthdays | first birthday photoshoot 1,300; birthday party photographer 480; photographer for birthday party 480; first birthday photographer 140; newborn and family photoshoot 3,600 | Good: 9-month milestone, 3rd birthday and upsherin. Birthday party and first birthday pages live |
| Bar and Bat Mitzvah, Jewish life cycle | bar mitzvah photographer 390; bat mitzvah photographer 390; bar and bat mitzvah photos 170 each; bat mitzvah photoshoot 170; upsherin 1,000; hanukkah photoshoot 260 | Strong: Bar Mitzvah gallery, upsherin gallery. No competitor in the OpenSEO set targets this community |
| Engagement, proposal, couples | engagement photographer near me 1,600; engagement photographer chicago 480; proposal photographer chicago 320; engagement party photos 110 | Good: Garfield Park engagement gallery |
| Celebrations | event photographer near me 1,600; party photographer 320 | Partial: Bar Mitzvah and upsherin galleries. One family-celebrations page, honest about what she has done |

## Phase 0: Foundations (now through December)

Most of this is off the site and owned by Gabi and Omer. It moves Maps and AI answers more than any page can.

1. **Business Profile verification.** Gabi redoes the video: one continuous recording that shows the street or a nearby landmark, her gear, and the profile open on the same phone. Then: 20 to 30 real session photos, the website field set to `https://tovyphotography.com/`, every session type as a service with its published price, the booking link set to /contact, and one post a week (drafts in `~/tovy-seo/gbp-posts-2026-10.md` on the Mac mini). Post using the GBP playbook in CLAUDE.md.
2. **Reviews.** Target 25 by year end; still 5. One message to every client from the last 12 months with the direct review link (`https://search.google.com/local/writereview?placeid=ChIJD8avA-_xcWwRzz4qPVTMPRQ`), then a request at every gallery delivery with a reminder 5 days later. Reply to each review, naming the session type and town. No incentives; Google prohibits them.
3. **Listings, in this order** (copy ready in `~/tovy-seo/listings-prep-2026-10.md`): Thumbtack, Yelp, Facebook Page, Apple Business Connect, then Bing Places by import once Google is verified. Then the pages AI answers cite: Chicago North Shore Moms' photographer resources, the NAPCP directory, the Skokie Chamber directory, and PartySlate for Bar and Bat Mitzvah. Same name, phone and website everywhere, and no street address. Every live profile URL goes into `sameAs` in `src/lib/site.ts`.
4. **Bing Webmaster Tools.** Import from Search Console and submit the sitemap. It shows the real Bing index count; Copilot and DuckDuckGo answer from that index.
5. **Prices hold** at the current packages (`site.pricing`) through at least January. If they change, every page that shows a price gets a new `updated` date and an IndexNow ping.
6. **Done:** Search Console connected (10-18) with the sitemap submitted (10-30); publishing fully automated since 10-05, rewrites on Mondays, new pages on Thursdays and the next priority item on Wednesdays (since 11-15); on-site audit fixes (PR #52).
7. Existing queue continues: rewrites of her own pages and the older posts. Maternity, Christmas and cake smash are confirmed offerings (Omer, 2026-11-15), so their pages are queued without waiting on new galleries.

## Phase 1: Milestones and birthdays (October to early January)

Her newborn clients age into these. Real demand, low difficulty, proof in hand.

| Page | Type | Target | Status |
|---|---|---|---|
| /sessions/birthday-party-photography | service | birthday party photographer 480; photographer for birthday party 480 | Live 10-29 |
| /sessions/first-birthday-photography | service | first birthday photoshoot 1,300; first birthday photographer 140 | Live 11-05 |
| /blog/what-is-an-upsherin | guide | upsherin 1,000 (she has the gallery; nobody competes) | About 11-12 |
| /blog/babys-first-year-photo-plan | guide | newborn and family photoshoot 3,600 | About 11-19 |
| /sessions/cake-smash-photography | service | cake smash photographer near me 590; cake smash photography near me 390; cake smash photoshoot 2,400 | About 11-25 |
| Rewrite /sessions/milestone-photography | rewrite | add birthday party and first birthday H3s, link the new pages | About 01-04 |

## Phase 2: Bar and Bat Mitzvah and Jewish life cycle (November to December)

Her strongest proof and the least competition. Spring mitzvahs are booked in winter, so all of this should be live by mid December.

| Page | Type | Target | Status |
|---|---|---|---|
| /blog/hanukkah-family-photoshoot | guide | hanukkah photoshoot 260 | Live 10-06 |
| /blog/bar-mitzvah-photographer-cost | cost | how much does a bar mitzvah photographer cost, plus AI answers | About 11-26 |
| Rewrite /sessions/bar-mitzvah-photography | rewrite | add a Bat Mitzvah section, Shabbat timing, synagogue portraits; open with a two-sentence answer to "Bar and Bat Mitzvah photographer in Skokie" | About 11-30 (moved up 11-05) |
| /blog/bat-mitzvah-photoshoot-guide | guide | bat mitzvah photoshoot 170; bat mitzvah photos 170 | About 12-03 |
| /blog/bar-mitzvah-photo-timeline | guide | bar mitzvah photos 170 | About 12-10 |
| Synagogue and venue guides | guide | only venues she has photographed in | Not queued |

## Phase 3: Celebrations, engagement parties, guides (January to March)

| Page | Type | Target |
|---|---|---|
| /sessions/family-celebration-photography | service | event photographer near me 1,600; party photographer 320 |
| Rewrite /sessions/engagement-photography | rewrite | engagement photos chicago 390; engagement photographer chicago 260; add an engagement party section (moved up to about 11-30) |
| Rewrite /sessions/proposal-photography | rewrite | proposal photographer chicago 320; chicago proposal photographer 320 (about 11-23; Search Console already shows it at 47 to 64 for these) |
| Remaining guides from the plan: siblings, what to wear (maternity, newborn), preparation, locations | guide | see content/seo-plan.md |

## Phase 4: Always on

- **Town page rewrites** (`rewrite-location-*`, one per Monday). Each opens with a two-sentence answer to "<service> photographer in <town>": who Gabi photographs there, in-home or outdoors, the distance from Skokie, and a link to /sessions for prices. Then town-specific family, newborn and maternity sections, the town's own FAQs and the nearest real gallery. Write for that town: on 11-02, 37 to 49% of each town page's text appeared word for word on 7 or more other town pages (Highland Park was 27% after its rewrite); aim for under 25%. Never name or compare other photographers. Any town page still without Search Console impressions in February gets reviewed for folding into a North Shore page.
- **The pricing page is the cost answer.** `rewrite-sessions-pricing` gives /sessions a two-sentence summary, a price table and two price FAQs, all from the packages list. The blog cost guides keep the outside price ranges.
- **Chicago (added 2026-11-15).** Chicago is the biggest market next to Skokie and had no page. A new `/locations/chicago` page (about 11-19) targets family photographer chicago 480, family photos chicago 480, chicago family photographer 390 and the Chicago newborn searches (about 730 combined), written about the North Side next to Skokie, with the West Rogers Park and Garfield Park Conservatory sessions as proof. The proposal and engagement rewrites aim at Chicago searches too. The largest Chicago group, maternity (chicago maternity photographer 1,000, maternity photographer chicago 720, maternity photos chicago 590, maternity photoshoot chicago 590), is the maternity rewrite (about 11-16), aimed at Chicago and the North Shore.
- **Skokie searches stay with the homepage.** No rewrite retitles a page to compete with the homepage for "newborn photographer skokie" or "family photographer skokie".
- **Gallery stories.** Each gallery page gets 150 to 250 words in Gabi's words: where, who, and what the session was like. They are the proof pages parents and AI engines look for, and they are thin today (103 to 131 words). The loop does not write these; they need Gabi.
- **Rewrites:** every page older than six months gets a pass with fresh internal links and new galleries.
- **Links:** Chicago North Shore Moms, the Skokie Chamber, synagogue and JCC vendor or resource lists, mohel, doula, lactation and pediatric referral pages, park district lists, and venue or planner credits after events. Target: 5 real local links in 90 days. Count only referring domains with a spam score under 30.
- Every new session becomes a gallery, a blog recap, a GBP post and an Instagram post, per CLAUDE.md.

## Phase 5: Seasonal and tier 2

- Christmas mini sessions page (`/sessions/christmas-mini-sessions`), 2026-11-15: christmas mini sessions near me 1,000, holiday mini sessions near me 320. Refresh it each October; add real dates only when Gabi announces them.
- Mother's Day and spring mini-session guides go live in late January or February, ahead of spring booking.
- Fall guide refresh in July; holiday guides refresh in September.
- Town pages tier 2 (Deerfield, Glencoe, Kenilworth) are on `hold` until the 12 town rewrites are done and all 12 show impressions in Search Console.

## AI search

- **Measured monthly** by the OpenSEO AI tracker: 20 questions in ChatGPT, Gemini, Google AI Overviews and Perplexity, collected on the 30th. Baseline 11-04: named in 22 of 80 answers, cited in 27. The weekly review shows the full block on the first Sunday of the month. One answer per question per engine is a thin sample, so read month-to-month moves as signals, not proof.
- **Before writing,** the loop reads the stored AI answers for the closest tracked question (free) and gives the page a short summary that answers that question with Gabi's real facts.
- **What the engines use:** single-town pages, pricing pages, directories and listings, Maps cards (AI Overviews and AI Mode), and other photographers' session stories. Our levers, in that order: town rewrites (Phase 4), the pricing rewrite (Phase 4), listings and the Business Profile (Phase 0), gallery stories (Phase 4).
- **Facts must agree everywhere,** because AI engines repeat contradictions. Open: the newborn page says sessions run 1.5 to 2 hours while quoting the 30-minute mini price. Prices hold (Phase 0).
- **Entity links:** `sameAs` lists only Instagram and the Maps listing. Each listing joins it as it goes live.
- **Already right, keep:** llms.txt built from site data, every AI crawler allowed, answer-first copy with FAQ markup, published prices, IndexNow on every publish.

## Choosing topics by search volume (added 2026-11-15)

- Every open queue item carries `searchVolume`: US monthly Google searches for its primary keyword, from OpenSEO, checked 2026-11-15. `null` means the tool has no number.
- New items need one of: 100 or more searches a month for a term that fits her work and her real galleries (Chicago terms count), or real Search Console impressions for the page already.
- Exceptions, on purpose:
  - Town pages. Volume tools report 0 to 10 for most towns, yet town pages earned 16 of the 75 clicks from 10-05 to 11-14. Search Console is the truth for towns.
  - Phase 2 Bar and Bat Mitzvah items. Low volume (10 to 390), but strong proof, buyer intent, and ChatGPT already names Tovy first for this.
- "Near me" terms (newborn photography near me 12,100, maternity photographer near me 9,900, family photographers near me 8,100) are decided by the Maps pack and the Business Profile, not by a page. Pages support them; Phase 0 wins them.
- National idea and how-to guides (family photo outfits 12,100, family photoshoot ideas 1,600, newborn photoshoot ideas 1,300) are big but rank 70 to 100 in Search Console and do not convert, so they stay at the end of the queue unless they use real galleries.
- Items under about 50 searches a month that are neither towns nor Phase 2 move to the end of the queue (done 2026-11-15 for the Riverwalk, Lincoln Park Conservatory and Botanic Garden guides).
- The weekly review refreshes these numbers on the first Sunday of each month and recommends new items.

### Highest intent, lowest competition (checked 2026-11-15)

Competition here means who holds Google's top 10 in a live mobile search (Chicago or Skokie). Keyword difficulty scores came back 0 for nearly every local term, so they say nothing. A top 10 full of individual photographers' sites is beatable; one full of directories (Yelp, Thumbtack, Expertise, Peerspace) is harder.

| Search | US monthly | Top 10 | Status |
|---|---|---|---|
| christmas mini sessions near me; holiday mini sessions near me | 1,000; 320 | 10 of 10 photographers | New page `christmas-mini-sessions`, published 2026-11-15 with an extra run (no dated event; book the Mini Session for holiday photos) |
| cake smash photographer near me (and photo, photoshoot, photography near me) | 590 (plus 260 to 390 each) | 9 of 10 photographers | New page `cake-smash-photography`, about 11-25 |
| engagement photos chicago | 390 | 9 of 10 photographers | Engagement rewrite, about 11-30 |
| proposal photographer chicago; chicago proposal photographer | 320; 320 | 8 of 10 photographers | Proposal rewrite, about 11-23 |
| family photographer chicago; family photos chicago | 480; 480 | 7 of 10 photographers | Chicago page, about 11-19 |
| newborn photographer chicago | 260 | 6 of 10 photographers | Chicago page newborn section |
| pregnancy photographer chicago; maternity photographer chicago il; maternity photoshoot chicago | 1,000; 720; 590 | 5 to 6 of 10 photographers | Maternity rewrite, about 11-16 |
| birthday photoshoot chicago | 50 | 5 of 10 photographers | Skip for now |

Proposal and engagement moved ahead of the pricing rewrite because proposals peak from Thanksgiving to Valentine's Day, and a page needs a few weeks to be crawled and settle before demand arrives.

## How often to publish (checked 2026-11-15)

- Google does not reward or punish how often a site publishes. Its spam policies target what gets published at scale: many low-value or unoriginal pages made mainly to rank ("scaled content abuse"), and near-identical city or region pages that funnel visitors to one place ("doorway abuse"). Neither sets a page count or a frequency.
- Google's people-first content checklist also warns against publishing lots of content across many topics hoping some ranks, leaning heavily on automation, writing outside your real expertise, and changing dates to look fresh.
- Google has said that site quality affects how fast and how much it crawls, and that publishing more does not speed up indexing.
- So the pace is set by quality, not by a calendar: three runs a week (Monday, Wednesday, Thursday) from 2026-11-15, each page built from Gabi's real sessions and her words, checked by the build, and indexed through the weekend Search Console requests.
- Guardrails that come with the faster pace:
  - Town and neighborhood pages stay at about one a week and must clear the under-25% shared-text bar.
  - No page for a service Gabi has no proof for, and nothing outside her work.
  - A rewritten page is left alone for about 4 weeks.
  - `updated` dates change only with a real content change.
  - If the weekly review shows pages piling up as "Discovered, currently not indexed", go back to two runs a week.

## How the loop enforces this

- `content/queue.json` is ordered by priority (intent, competition, volume, timing; see "Choosing topics by search volume"). Mondays the runner takes the first queued `rewrite`, Thursdays the first queued new page, Wednesdays the next item of either kind that is not a town page, skipping items whose branch already exists; each day falls back to queue order. Items with status `hold` are never picked.
- Items the writer blocks (missing sources, cannibalization) are recorded locally and skipped until a person edits the queue.
- Items with a `gate` (a pattern tested against gallery titles and descriptions) wait until a matching gallery exists. No item uses one since 2026-11-15.
- Before writing, the writer reads the stored AI answers for the item's question; queue notes carry what the 11-04 baseline found for each queued town and the pricing page.
- Rewrites stay interleaved with new pages (Monday, Wednesday and Thursday). National how-to guides (what to wear, preparation, siblings, birth announcements) sit at the end of the queue since 2026-10-30: Pinterest, Reddit and Instagram hold those results, and local and commercial pages convert better.

## Fixing what the review finds (added 2026-11-29)

Publishing pages is one loop. Finding and fixing what is wrong is a second one, and it covers the whole site, not only new pages.

- **Sunday, measure.** The weekly review keeps one running fix list (`~/tovy-seo/fix-list.md` on the loop host): every problem, its evidence, one concrete fix, an owner (Claude, the content loop, Omer or Gabi) and what happened after it was fixed. It also runs a drop check on every page that ranked and then fell, working down a fixed list of causes: too little data, a wider mix of searches, automated checks, URL versions, two of her pages competing, a recent rewrite, Google not having re-read the page, other sites moving up, or unclear.
- **Tuesday, fix.** A fix run takes the open Claude items. Mechanical fixes (titles, descriptions, internal links, image alt text, headings, structured data, sitemap errors, typos) are built, checked, merged and verified live by the run itself. Anything that touches prices, travel wording, claims about places or session types, names, Gabi's own sentences, new or removed pages, this roadmap or the queue becomes a PR titled "Needs Omer:" and waits for him.
- **First Sunday of the month, plan.** The review writes a whole-site plan for everything that is not a new page: internal links, photos, structured data, titles and descriptions, speed, the Business Profile and reviews, listings and links, and AI answers.
- **Rankings.** Both rank trackers run every Sunday: 85 keywords, about $1.27 a week (approved 2026-11-29). They follow the searches where she is already on Google's first two pages and the searches each new or rewritten page aims at. The review may recommend more keywords when a search holds position 20 or better; it does not add them itself. They are the cleanest evidence for a drop, because average position in Search Console moves whenever a page starts showing for new searches.
- **Titles.** Every title is 60 characters or fewer in total. `pageTitle()` in `src/lib/seo.ts` adds the brand only when it fits (PR #76).

## Open decisions

Gabi:
- Record the Business Profile verification video (Phase 0, item 1).
- Send the review requests (Phase 0, item 2).
- Maternity photos from the River North, Skokie and Evanston sessions. The maternity pages no longer wait on them, but a real gallery would make the maternity rewrite and the ideas guide much stronger, and the maternity page has no maternity photo in its hero.
- Christmas and cake smash: any real photos from past sessions, and whether she provides the cake, backdrop or props for cake smash. The pages say nothing about either until she does.
- Newborn sessions: which package they use and how long they run.
- Which town the Hoffman newborn gallery was in.
- OK two lines on live pages: the rain date on the family cost guide, and "I confirm what is required for our date before we book" on the Highland Park page.
- Gallery stories in her own words (Phase 4).

Omer:
- Set up Bing Webmaster Tools (Phase 0, item 4).
- Skokie session pages: (a) accept that the homepage owns the Skokie searches and retitle the newborn and family session pages to service plus North Shore, or (b) push the session pages with internal links. The 11-02 audit recommends (a).
- A Pinterest business account, yes or no. ChatGPT cited Pinterest for "what to wear for family photos", and the outfits and ideas guides are image-led.
- A paid press release, yes or no. A competitor's release on apnews.com was the most cited outside source in the 11-04 AI answers. Not in the plan unless approved.
- Lower the Skokie rank tracker from 40 results to 20, to cut its errors and its cost.
- Conversion tracking (GA4 or a contact-form event). Today inquiries are counted only through the private lead-source email.

## What success looks like

These are targets, not forecasts.

| By | Signal | Status 2026-11-05 |
|---|---|---|
| End of October | GBP pin fixed, 10 or more reviews, Search Console connected, Phase 1 started | Search Console and Phase 1 done; profile unverified; 5 reviews |
| End of November | Profile verified with 20 or more photos; Bing Webmaster Tools set up; Thumbtack, Yelp and Facebook Page live; 12 reviews | |
| End of December | Tovy in the Skokie Maps pack for "family photographer" and "newborn photographer"; 25 reviews; Phase 2 published; AI tracker names Tovy in 30 of 80 answers | |
| End of March | Phase 1 and Phase 3 published; 30 or more organic clicks a week from non-brand queries; 5 real local links; AI tracker names Tovy in 40 of 80, Perplexity in 5 or more | |
| End of June | Tier 2 town pages decided; inquiries traceable to organic in the contact form | |
