import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import Link from "next/link";
import ScrollReveal from "@/components/ScrollReveal";
import { businessRef, ogImages } from "@/lib/site";
import { testimonials } from "@/lib/testimonials";

export const metadata: Metadata = {
  title: pageTitle("Reviews from Skokie and North Shore Families"),
  description:
    "Real reviews from newborn, family and event sessions with Tovy Photography in Skokie, Evanston and Chicago\'s North Shore.",
  alternates: {
    canonical: "https://tovyphotography.com/testimonials",
  },
  openGraph: {
    title: "Reviews and Testimonials | Tovy Photography",
    description:
      "Real reviews from families who trusted Tovy Photography to capture their most meaningful moments.",
    url: "https://tovyphotography.com/testimonials",
    images: ogImages(),
  },
};


export default function TestimonialsPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    // Same business record as every page (@id), so the reviews attach to it instead of a
    // second, separate business. reviewCount matches the reviews marked up on this page.
    ...businessRef(),
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: "5",
      reviewCount: String(testimonials.length),
    },
    review: testimonials.map((t) => ({
      "@type": "Review",
      reviewRating: {
        "@type": "Rating",
        ratingValue: "5",
      },
      author: {
        "@type": "Person",
        name: t.name,
      },
      reviewBody: t.quote,
    })),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Hero */}
      <section className="pt-32 pb-16 px-6 lg:px-8 text-center">
        <div className="mx-auto max-w-3xl">
          <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-6xl mb-6 text-charcoal">
            Kind Words
          </h1>
          <p className="text-charcoal-light text-lg leading-relaxed">
            Nothing means more than hearing how these moments made families feel.
            Here&apos;s what they had to say.
          </p>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="px-6 pb-20 md:pb-32 lg:px-8">
        <div className="mx-auto max-w-4xl">
          <div className="space-y-12">
            {testimonials.map((t, i) => (
              <ScrollReveal key={i} animation="fade-up" delay={i * 200}>
                <div className="border-l-2 border-sage/30 pl-8 py-4">
                  <svg
                    className="mb-4 h-8 w-8 text-rose/60"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                  </svg>
                  <p className="text-lg md:text-xl italic leading-relaxed text-charcoal-light mb-6">
                    &ldquo;{t.quote}&rdquo;
                  </p>
                  <div>
                    <p className="font-semibold text-charcoal">{t.name}</p>
                    <p className="text-sm text-charcoal-light">
                      {t.session} · {t.location}
                    </p>
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-sage/10 px-6 py-20 md:py-32 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <ScrollReveal animation="scale-in">
            <h2 className="font-[family-name:var(--font-cormorant)] text-3xl md:text-5xl mb-6 text-charcoal">
              Ready to create your own experience?
            </h2>
            <p className="mb-8 text-charcoal-light">
              I&apos;d love to hear about your family and what you&apos;re looking for.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-sage bg-sage px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-sage-dark hover:border-sage-dark"
            >
              Book Your Session
            </Link>
          </ScrollReveal>
        </div>
      </section>
    </>
  );
}
