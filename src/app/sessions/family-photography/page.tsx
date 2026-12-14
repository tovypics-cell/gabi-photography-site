import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import Image from "next/image";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import StickyBookingBar from "@/components/StickyBookingBar";
import { services } from "@/lib/services";
import { locationPages } from "@/lib/locations";
import { site, breadcrumbJsonLd, serviceJsonLd as buildServiceJsonLd, ogImages } from "@/lib/site";

export const metadata: Metadata = {
  title: pageTitle("Skokie Family Photographer, North Shore"),
  description:
    "Lifestyle family photography in Skokie, Evanston and Chicago's North Shore. Outdoor sessions and in-home family photoshoots in natural light, from $300.",
  alternates: {
    canonical: "https://tovyphotography.com/sessions/family-photography",
  },
  openGraph: {
    title: "Family Photography in Skokie & Chicago's North Shore | Tovy Photography",
    description:
      "Natural, relaxed family photography in Skokie, Evanston, and Chicago's North Shore. Outdoor and in-home sessions that capture real connection.",
    url: "https://tovyphotography.com/sessions/family-photography",
    images: ogImages("/photos/family-hero-park-laughing.jpg", "Parents laughing with their two kids during a relaxed outdoor family session"),
  },
};

const faqs = [
  {
    q: "What should we wear for family photos?",
    a: "Coordinate, don't match. Pick 2 to 3 complementary colors in soft, warm tones: cream, olive, rust, navy, mustard. Avoid logos, neon, and all-white (it reflects light and washes everyone out). I provide wardrobe guidance with Classic and Full sessions.",
  },
  {
    q: "My kids won't sit still. Is that okay?",
    a: "That's the best-case scenario. I don't need kids to sit still. I need them to be themselves. Running, climbing, laughing, refusing to cooperate and then suddenly hugging their sibling? That's the good stuff.",
  },
  {
    q: "When is the best time for outdoor family photos?",
    a: "Golden hour, about 60 to 90 minutes before sunset. The light is warm, soft, and flattering for everyone. I'll suggest the ideal time based on the season and your session date.",
  },
  {
    q: "How far in advance should I book?",
    a: "For fall sessions (the most popular), I recommend booking in August or early September. For other seasons, 2 to 3 weeks ahead usually works. Holiday card sessions should be booked by early October.",
  },
  {
    q: "Where do you shoot family sessions?",
    a: "Throughout Skokie, Evanston, Wilmette, Lincolnwood, and the broader North Shore. I have favorite spots in each area, but I'm also happy to photograph at a location that's meaningful to your family.",
  },
  {
    q: "Can I include our dog?",
    a: "Yes! Pets are absolutely welcome. They're part of the family.",
  },
  {
    q: "What is lifestyle family photography?",
    a: "Lifestyle family photography is a relaxed, unposed style where I photograph your family doing real things together, with gentle guidance instead of stiff poses. It works outdoors at a park or as an in-home family photoshoot on your couch, in your kitchen or in your backyard, all in natural light.",
  },
];

export default function FamilyPhotographyPage() {
  // Same business record (@id) and 13-town service area as every other page.
  const serviceJsonLd = buildServiceJsonLd({
    name: "Family photography",
    serviceType: "Family Photography",
    url: `${site.url}/sessions/family-photography`,
    description:
      "Natural, relaxed family photography in Skokie, Evanston, and Chicago's North Shore. Outdoor and in-home sessions.",
    image: `${site.url}/photos/family-hero-park-laughing.jpg`,
  });

  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((f) => ({
      "@type": "Question",
      name: f.q,
      acceptedAnswer: { "@type": "Answer", text: f.a },
    })),
  };

  const why = services["family-photography"].why;
  const towns = Object.values(locationPages);
  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: site.url },
    { name: "Sessions and Pricing", url: `${site.url}/sessions` },
    { name: "Family Photographer", url: `${site.url}/sessions/family-photography` },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(serviceJsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />

      {/* Hero: image left, text right */}
      <section
        className="pt-28 pb-16 md:pt-36 md:pb-20 px-6 lg:px-8"
        style={{ backgroundColor: "#E8D5CE" }}
      >
        <div className="mx-auto max-w-6xl grid gap-10 md:grid-cols-2 items-center">
          <div className="relative aspect-[4/5] w-full overflow-hidden">
            <Image
              src="/photos/family-hero-park-laughing.jpg"
              alt="family photography Skokie IL, parents laughing with their two kids during a relaxed outdoor session on Chicago's North Shore"
              fill
              className="object-cover"
              sizes="(max-width: 768px) 100vw, 50vw"
              priority
              quality={85}
            />
          </div>
          <div className="text-center md:text-left">
            <p className="mb-4 text-sm font-medium uppercase tracking-[0.25em] text-charcoal/50">
              Skokie &amp; Chicago North Shore
            </p>
            <h1 className="font-[family-name:var(--font-cormorant)] text-5xl md:text-6xl lg:text-7xl text-charcoal mb-6">
              Family Photography
            </h1>
            <p className="text-charcoal/70 text-lg mb-10">
              Real moments with the people who matter most.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-charcoal bg-charcoal px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-charcoal"
            >
              Book Your Family Session
            </Link>
          </div>
        </div>
      </section>

      {/* Citable summary */}
      <section className="px-6 pt-16 lg:px-8">
        <div className="mx-auto max-w-3xl space-y-4 text-lg md:text-xl leading-relaxed text-charcoal">
          <p>Tovy Photography offers lifestyle family photography in Skokie, IL and across Chicago's North Shore, either outdoors at a park or as an in-home family photoshoot in your own house or backyard, for families in Evanston, Wilmette, Lincolnwood, Glenview and Chicago. Sessions are natural light and gently guided, and start at $300 with edited images and full print rights included.</p>
          <p>I photograph lifestyle family sessions, which means no stiff line-ups and no forced smiles. You walk, play and talk to each other, and I photograph what that looks like on a good day.</p>
        </div>
      </section>

      {/* Section 1: The Experience */}
      <section className="px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-2 items-center">
          <ScrollReveal animation="fade-right">
            <div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-6 text-charcoal">
                What a family session actually looks like
              </h2>
              <div className="space-y-4 text-charcoal-light leading-relaxed">
                <p>Nobody stands in a line and says cheese.</p>
                <p>
                  A session with me looks like your family being your family:
                  walking through a park, sitting on a blanket, kids running
                  ahead, someone tickling someone, everyone laughing. I guide you
                  gently (&ldquo;walk toward me,&rdquo; &ldquo;whisper something
                  silly to each other&rdquo;) but I never force a pose that
                  doesn&apos;t feel like you.
                </p>
                <p>
                  I photograph families throughout Skokie, Evanston, Wilmette, and
                  the North Shore. At parks you already love, in your own backyard,
                  or inside your home where the real life happens. The location
                  should feel natural to your family, not like a backdrop you
                  drove an hour to find.
                </p>
                <p>
                  The photos you get back? They look like your family on your best
                  day.
                </p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl pt-2 text-charcoal">
                  What is lifestyle family photography?
                </h3>
                <p>
                  Lifestyle family photography is a relaxed, unposed style that
                  photographs your family doing real things together, instead of
                  lining up in front of a backdrop. It looks like the{" "}
                  <Link
                    href="/gallery/family/keay-nature-center-wilmette-family-session"
                    className="text-sage-dark underline underline-offset-4"
                  >
                    family session I photographed at Keay Nature Center in Wilmette
                  </Link>
                  : walking the trails, sitting on a blanket in the tall grass, and
                  kids being lifted into the air.
                </p>
              </div>
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" delay={150}>
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/photos/family-kids-walking-path.jpg"
                alt="family photography session in Skokie park, four siblings walking hand in hand during golden hour"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 2: Who It's For */}
      <section className="bg-white px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-6 text-charcoal">
              Every kind of family
            </h2>
            <p className="text-charcoal-light leading-relaxed mb-6">
              Whether it&apos;s just the three of you or a four-generation
              gathering at grandma&apos;s house, family sessions are designed to
              be flexible. I regularly photograph:
            </p>
            <ul className="space-y-3 text-charcoal-light leading-relaxed mb-6">
              {[
                "Growing families with young kids",
                "Extended families and multigenerational groups",
                "Couples without kids who want beautiful portraits together",
                "Siblings, chaotic energy included",
                "Families going through transitions who want to freeze a moment in time",
              ].map((item, i) => (
                <li key={i} className="flex gap-3">
                  <svg
                    className="h-5 w-5 shrink-0 mt-0.5 text-sage"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                  >
                    <path
                      fillRule="evenodd"
                      d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="text-charcoal-light leading-relaxed">
              Your family doesn&apos;t need to be &ldquo;picture perfect.&rdquo;
              They need to be present. I&apos;ll handle the rest.
            </p>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl mt-8 mb-4 text-charcoal">
              Do you photograph large or extended families?
            </h3>
            <p className="text-charcoal-light leading-relaxed">
              Yes, grandparents, cousins and everyone in between are welcome, and
              the Full session gives a bigger group the time it needs. Here is how
              I plan{" "}
              <Link
                href="/sessions/extended-family-photography"
                className="text-sage-dark underline underline-offset-4"
              >
                extended family photo sessions
              </Link>
              .
            </p>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 3: Session Options */}
      <section className="px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-6xl grid gap-12 md:grid-cols-2 items-center">
          <ScrollReveal animation="fade-right">
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <Image
                src="/photos/hero-mom-lift-kiss-bw.jpg"
                alt="family photographer Evanston, mom lifting and kissing her laughing daughter during outdoor session"
                fill
                className="object-cover"
                sizes="(max-width: 768px) 100vw, 50vw"
                quality={85}
              />
            </div>
          </ScrollReveal>
          <ScrollReveal animation="fade-left" delay={150}>
            <div>
              <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-6 text-charcoal">
                How family sessions work
              </h2>
              <div className="space-y-5 text-charcoal-light leading-relaxed">
                <p>
                  <strong className="text-charcoal font-medium">Outdoor sessions</strong>:
                  Parks throughout the North Shore offer incredible backdrops. I
                  know the best spots in Skokie (Emily Oaks Nature Center, Laramie
                  Park), Evanston, Wilmette, and beyond. Golden hour, that warm
                  light about an hour before sunset, makes everything glow.
                </p>
                <p>
                  <strong className="text-charcoal font-medium">In-home sessions</strong>:
                  Some of my favorite family photos happen on the couch, in the
                  kitchen, or on the front porch. These sessions capture the
                  everyday moments that feel ordinary now and priceless later.
                </p>
                <p>
                  <strong className="text-charcoal font-medium">Wardrobe guidance</strong>:
                  For Classic and Full sessions, I&apos;ll help you coordinate
                  outfits before the session so everything looks intentional
                  without looking overdone. Think warm neutrals, soft textures,
                  nothing too matchy.
                </p>
                <h3 className="font-[family-name:var(--font-cormorant)] text-2xl pt-2 text-charcoal">
                  What happens during an in-home family photoshoot?
                </h3>
                <p>
                  An in-home family photoshoot is a regular afternoon at your
                  house: I find the best window light, and you play, cuddle and
                  read together while I photograph it. Your home doesn&apos;t
                  need to be tidy for it to work. See the{" "}
                  <Link
                    href="/gallery/family/west-rogers-park-9-month-family-session"
                    className="text-sage-dark underline underline-offset-4"
                  >
                    in-home family session I photographed in West Rogers Park
                  </Link>{" "}
                  for what it looks like.
                </p>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 4: Pricing */}
      <section className="bg-white px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal animation="fade-up">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-6 text-charcoal">
              Family session pricing
            </h2>
            <h3 className="font-[family-name:var(--font-cormorant)] text-2xl mb-4 text-charcoal">
              How much does a family photographer cost in Skokie?
            </h3>
            <p className="text-charcoal-light leading-relaxed mb-8">
              Sessions start at $300 for a 30-minute mini session, perfect for
              seasonal updates and quick family portraits. The Classic session
              ($425, 60 minutes) is the most popular choice for families who want
              more relaxed coverage and time to capture real moments. The Full
              session ($550, 90 minutes) is ideal for extended families and
              multigenerational groups. For a wider look at what shapes the
              price, read my{" "}
              <Link
                href="/blog/how-much-do-family-photos-cost-north-shore"
                className="text-sage-dark underline underline-offset-4"
              >
                guide to family photo costs on the North Shore
              </Link>
              .
            </p>
            <Link
              href="/sessions#pricing"
              className="inline-block border border-sage px-6 py-2.5 text-sm font-medium uppercase tracking-widest text-sage transition-all hover:bg-sage hover:text-white"
            >
              View Full Pricing
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Section 5: FAQ */}
      {/* What makes it work */}
      <section className="bg-white px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-8 text-charcoal">
            What makes family photos work
          </h2>
          <ul className="space-y-6">
            {why.items.map((item, i) => (
              <li key={i} className="border-l-2 border-sage pl-5">
                <p className="text-charcoal leading-relaxed">
                  <strong className="font-semibold">{item.title}</strong> {item.body}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <ScrollReveal animation="fade-up">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-4xl mb-10 text-charcoal text-center">
              Common questions about family photography
            </h2>
          </ScrollReveal>
          <div className="space-y-3">
            {faqs.map((f, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 50}>
                <details className="group border border-charcoal/10 bg-white">
                  <summary className="flex cursor-pointer items-center justify-between gap-4 px-6 py-4 text-charcoal font-medium list-none [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <svg
                      className="h-4 w-4 shrink-0 text-sage transition-transform duration-200 group-open:rotate-180"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                      strokeWidth={2}
                    >
                      <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
                    </svg>
                  </summary>
                  <p className="px-6 pb-5 text-charcoal-light leading-relaxed">{f.a}</p>
                </details>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Section 6: CTA */}
      <section className="bg-sage/15 px-6 py-20 md:py-28 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal animation="scale-in">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl mb-6 text-charcoal">
              Let&apos;s plan your family session
            </h2>
            <p className="mb-8 text-charcoal-light leading-relaxed">
              Tell me about your family and what kind of session feels right.
              I&apos;ll help you pick the perfect time, location, and package.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-sage bg-sage px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-sage-dark hover:border-sage-dark"
            >
              Get in Touch
            </Link>
          </ScrollReveal>
        </div>
      </section>

      {/* Related links */}
      <section className="px-6 py-14 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-charcoal/50 mb-5">
            Keep Exploring
          </p>
          <div className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm">
            <Link href="/sessions/newborn-photography" className="text-sage-dark hover:underline underline-offset-4">
              Newborn Photography &rarr;
            </Link>
            <Link href="/gallery/family" className="text-sage-dark hover:underline underline-offset-4">
              View the Family Gallery &rarr;
            </Link>
            <Link href="/blog/what-to-wear-family-photo-session" className="text-sage-dark hover:underline underline-offset-4">
              What to Wear for Family Photos &rarr;
            </Link>
            <Link href="/blog/best-family-photo-locations-skokie-north-shore" className="text-sage-dark hover:underline underline-offset-4">
              Family Photo Locations in Skokie &rarr;
            </Link>
            <Link href="/blog/outdoor-family-photo-locations-north-shore-chicago" className="text-sage-dark hover:underline underline-offset-4">
              Outdoor Family Photo Locations &rarr;
            </Link>
          </div>
        </div>
      </section>

      {/* Spacer so the sticky bar never covers the footer content */}
      <div className="h-14" />

      {/* Service areas */}
      <section className="px-6 pb-16 lg:px-8">
        <div className="mx-auto max-w-3xl">
          <h2 className="font-[family-name:var(--font-cormorant)] text-2xl mb-4 text-charcoal">
            Where I photograph
          </h2>
          <div className="flex flex-wrap gap-3">
            {towns.map((t) => (
              <Link
                key={t.slug}
                href={`/locations/${t.slug}`}
                className="border border-charcoal/15 px-4 py-2 text-sm text-charcoal hover:border-sage hover:text-sage-dark transition-colors"
              >
                {t.name}
              </Link>
            ))}
          </div>
        </div>
      </section>

      <StickyBookingBar />
    </>
  );
}
