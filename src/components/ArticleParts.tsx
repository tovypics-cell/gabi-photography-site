// The pieces of the guide article layout (BlogPost.layout === "guide"): who wrote it, the quick
// answer, key takeaways, a contents list, a booking block with the Google rating, a client's own
// words, and Gabi's bio. Server components; the blog post page puts them together.
import Image from "next/image";
import Link from "next/link";
import { site, formatLongDate } from "@/lib/site";
import type { Testimonial } from "@/lib/testimonials";
import type { BlogPost } from "@/lib/blog-data";

const AVATAR = "/photos/gabi-avatar.jpg";
const serif = "font-[family-name:var(--font-cormorant)]";
const label = "text-[11px] font-medium uppercase tracking-[0.18em]";

// The two booking invitations inside an article, worded for the session the article is about.
const INVITES: Record<NonNullable<BlogPost["topic"]> | "family", { question: string; offer: string; heading: string }> = {
  family: {
    question: "Planning family photos on the North Shore?",
    offer: "and I will suggest a spot and a time that fit your family.",
    heading: "Tell me about your family",
  },
  engagement: {
    question: "Planning engagement photos in Chicago or on the North Shore?",
    offer: "and I will suggest a spot and a time that fit the two of you.",
    heading: "Tell me about your engagement session",
  },
  maternity: {
    question: "Planning maternity photos in Chicago or on the North Shore?",
    offer: "and I will suggest a spot and a time that fit you.",
    heading: "Tell me about your maternity session",
  },
  newborn: {
    question: "Planning newborn photos on the North Shore?",
    offer: "and I will suggest a time that fits your baby and your family.",
    heading: "Tell me about your newborn session",
  },
  mitzvah: {
    question: "Planning Bar or Bat Mitzvah photos on the North Shore?",
    offer: "and I will suggest times for the photos that fit your day.",
    heading: "Tell me about your Bar or Bat Mitzvah",
  },
};

export interface TocItem {
  id: string;
  text: string;
}

function GoogleMark({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 48 48" aria-hidden="true" focusable="false">
      <path fill="#4285F4" d="M45.12 24.5c0-1.56-.14-3.06-.4-4.5H24v8.51h11.84c-.51 2.75-2.06 5.08-4.39 6.64v5.52h7.11c4.16-3.83 6.56-9.47 6.56-16.17z" />
      <path fill="#34A853" d="M24 46c5.94 0 10.92-1.97 14.56-5.33l-7.11-5.52c-1.97 1.32-4.49 2.1-7.45 2.1-5.73 0-10.58-3.87-12.31-9.07H4.34v5.7C7.96 41.07 15.4 46 24 46z" />
      <path fill="#FBBC05" d="M11.69 28.18C11.25 26.86 11 25.45 11 24s.25-2.86.69-4.18v-5.7H4.34C2.85 17.09 2 20.45 2 24c0 3.55.85 6.91 2.34 9.88l7.35-5.7z" />
      <path fill="#EA4335" d="M24 10.75c3.23 0 6.13 1.11 8.41 3.29l6.31-6.31C34.91 4.18 29.93 2 24 2 15.4 2 7.96 6.93 4.34 14.12l7.35 5.7c1.73-5.2 6.58-9.07 12.31-9.07z" />
    </svg>
  );
}

function InstagramMark() {
  return (
    <svg className="h-[18px] w-[18px]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true" focusable="false">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.9" fill="currentColor" stroke="none" />
    </svg>
  );
}

// "★★★★★ Rated 5.0 on Google · 11 reviews", linking to the Google Business Profile.
export function GoogleRating({ onDark = false }: { onDark?: boolean }) {
  const { rating, count } = site.googleReviews;
  return (
    <p className={`flex flex-wrap items-center gap-x-3 gap-y-2 ${label} ${onDark ? "text-cream/80" : "text-charcoal-light"}`}>
      <span className="text-base tracking-[0.2em] text-[#D9B872]" aria-hidden="true">
        ★★★★★
      </span>
      <span>Rated {rating} on</span>
      <a
        href={site.googleProfile}
        target="_blank"
        rel="noopener"
        className={`inline-flex items-center gap-2 border-b pb-0.5 transition-colors ${
          onDark ? "border-cream/40 text-cream hover:border-cream" : "border-charcoal/30 text-charcoal hover:border-charcoal"
        }`}
      >
        <GoogleMark />
        Google
      </a>
      <span>
        {count} reviews
      </span>
    </p>
  );
}

// Under the title: Gabi's photo, name and role, then when the article was published and updated.
export function ArticleAuthor({ published, updated }: { published: string; updated?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-center gap-x-5 gap-y-4 border-y border-charcoal/10 py-5">
      <Link href="/about" aria-label={`About ${site.photographer}`} className="shrink-0">
        <Image src={AVATAR} alt={`${site.photographer}, photographer at ${site.name}`} width={56} height={56} className="h-14 w-14 rounded-full object-cover" priority />
      </Link>
      <div className="mr-auto">
        <p className={`${serif} text-xl leading-tight text-charcoal`}>
          <Link href="/about" className="underline decoration-charcoal/30 decoration-1 underline-offset-4 hover:text-sage-dark hover:decoration-sage-dark transition-colors">
            {site.photographer}
          </Link>
        </p>
        <p className="text-sm text-charcoal-light">Founder &amp; Photographer @ {site.name}</p>
      </div>
      <dl className="flex gap-8 text-sm">
        <div>
          <dt className={`${label} text-sage-dark`}>Published</dt>
          <dd className="text-charcoal">{formatLongDate(published)}</dd>
        </div>
        {updated && updated !== published && (
          <div>
            <dt className={`${label} text-sage-dark`}>Updated</dt>
            <dd className="text-charcoal">{formatLongDate(updated)}</dd>
          </div>
        )}
      </dl>
      <a href={site.instagram} target="_blank" rel="noopener" aria-label={`${site.photographer} on Instagram`} className="text-charcoal-light hover:text-sage-dark transition-colors">
        <InstagramMark />
      </a>
    </div>
  );
}

// The answer first, then the takeaways, then where everything is.
export function ArticleSummary({ answer, takeaways, toc, topic }: { answer?: string; takeaways?: string[]; toc: TocItem[]; topic?: BlogPost["topic"] }) {
  const invite = INVITES[topic ?? "family"];
  return (
    <>
      {answer && (
        <div className="mb-8 border-l-2 border-sage pl-6">
          <p className={`${label} mb-2 text-sage-dark`}>Quick answer</p>
          <p className="text-lg leading-relaxed text-charcoal md:text-xl">{answer}</p>
        </div>
      )}
      {takeaways && takeaways.length > 0 && (
        <div className="mb-8 rounded-sm bg-[#E8D5CE]/30 p-6 md:p-8">
          <h2 id="key-takeaways" className={`${serif} mb-4 text-2xl text-charcoal md:text-3xl`}>
            Key takeaways
          </h2>
          <ul className="space-y-3 text-base leading-relaxed text-charcoal-light">
            {takeaways.map((t) => (
              <li key={t} className="flex gap-3">
                <span className="mt-[0.7em] h-px w-4 shrink-0 bg-sage-dark" aria-hidden="true" />
                <span>{t}</span>
              </li>
            ))}
          </ul>
          <p className="mt-6 border-t border-charcoal/10 pt-5 text-sm text-charcoal-light">
            {invite.question}{" "}
            <Link href="/contact" className="text-sage-dark underline">
              Tell me what you have in mind
            </Link>{" "}
            {invite.offer}
          </p>
        </div>
      )}
      {toc.length >= 3 && (
        <nav aria-label="On this page" className="mb-12">
          <p className={`${label} mb-3 text-sage-dark`}>On this page</p>
          <ol className="space-y-1.5 text-base text-charcoal-light">
            {toc.map((t, i) => (
              <li key={t.id} className="flex gap-3">
                <span className="w-5 shrink-0 text-sm tabular-nums text-sage-dark">{i + 1}.</span>
                <a href={`#${t.id}`} className="hover:text-sage-dark transition-colors">
                  {t.text}
                </a>
              </li>
            ))}
          </ol>
        </nav>
      )}
    </>
  );
}

// A way to book, with what clients say, partway down the article and again at the end.
export function BookingBlock({ review, topic }: { review?: { testimonial: Testimonial; excerpt: string }; topic?: BlogPost["topic"] }) {
  return (
    <aside className="my-14 rounded-sm bg-charcoal p-8 text-cream md:p-10">
      <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div className="max-w-md">
          <h2 className={`${serif} mb-3 text-3xl leading-tight text-cream md:text-4xl`}>{INVITES[topic ?? "family"].heading}</h2>
          <p className="text-base leading-relaxed text-cream/80">
            What you are picturing, when, and where. I will write back with dates and a location that suits the light.
          </p>
        </div>
        <Link
          href="/contact"
          className="inline-block shrink-0 bg-cream px-8 py-4 text-center text-xs font-medium uppercase tracking-[0.22em] text-charcoal transition-colors hover:bg-white"
        >
          Book your session
        </Link>
      </div>
      {review && (
        <figure className="mt-8 border-t border-cream/15 pt-7">
          <blockquote className={`${serif} text-xl italic leading-relaxed text-cream md:text-2xl`}>&ldquo;{review.excerpt}&rdquo;</blockquote>
          <figcaption className="mt-3 text-sm text-cream/70">
            {review.testimonial.name}, {review.testimonial.session.toLowerCase()}, {review.testimonial.location.replace(/, IL$/, "")}.{" "}
            <Link href="/testimonials" className="underline hover:text-cream">
              Read the full review
            </Link>
          </figcaption>
        </figure>
      )}
      <div className={review ? "mt-7" : "mt-8 border-t border-cream/15 pt-7"}>
        <GoogleRating onDark />
      </div>
    </aside>
  );
}

// The person, at the end: who wrote it, when it last changed, and who she is.
export function ArticleBio({ updated }: { updated: string }) {
  return (
    <div className="mt-16 flex flex-col gap-6 border-t border-charcoal/10 pt-10 sm:flex-row">
      <Image src={AVATAR} alt={`${site.photographer}, photographer at ${site.name}`} width={84} height={84} className="h-[84px] w-[84px] shrink-0 rounded-full object-cover" />
      <div>
        <p className={`${serif} text-2xl text-charcoal`}>
          Written by{" "}
          <Link href="/about" className="underline decoration-charcoal/30 decoration-1 underline-offset-4 hover:text-sage-dark hover:decoration-sage-dark transition-colors">
            {site.photographer}
          </Link>
        </p>
        <p className={`${label} mb-3 mt-1 text-sage-dark`}>Last updated {formatLongDate(updated)}</p>
        <p className="text-base leading-relaxed text-charcoal-light">
          Gabi Tovy is the Skokie family photographer behind {site.name}, photographing families, newborns, milestones and events in Skokie,
          Evanston, Wilmette, Lincolnwood and across Chicago&apos;s North Shore. Sessions happen in your home or outdoors in natural light.
        </p>
        <p className="mt-3 flex flex-wrap gap-x-6 gap-y-1 text-sm">
          <Link href="/about" className="text-sage-dark underline">
            More about Gabi
          </Link>
          <a href={site.instagram} target="_blank" rel="noopener" className="text-sage-dark underline">
            {site.instagramHandle} on Instagram
          </a>
        </p>
      </div>
    </div>
  );
}
