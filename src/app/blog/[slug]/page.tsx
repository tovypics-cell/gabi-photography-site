import type { Metadata } from "next";
import { pageTitle } from "@/lib/seo";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import PlaceholderImage from "@/components/PlaceholderImage";
import { ArticleAuthor, ArticleSummary, BookingBlock, ArticleBio, GoogleRating, type TocItem } from "@/components/ArticleParts";
import { testimonials } from "@/lib/testimonials";
import {
  getAllPosts,
  getPostBySlug,
  formatDate,
  blogPosts,
} from "@/lib/blog-data";
import {
  site,
  faqJsonLd,
  breadcrumbJsonLd,
  personRef,
  businessRef,
  logoUrl,
  ogImages,
  formatLongDate,
} from "@/lib/site";

interface Props {
  params: Promise<{ slug: string }>;
}

const contentClass = `max-w-none text-charcoal-light leading-relaxed text-base md:text-lg
  [&_h2]:font-[family-name:var(--font-cormorant)] [&_h2]:text-charcoal [&_h2]:text-2xl [&_h2]:md:text-3xl [&_h2]:mt-12 [&_h2]:mb-4 [&_h2]:scroll-mt-28
  [&_h3]:font-[family-name:var(--font-cormorant)] [&_h3]:text-charcoal [&_h3]:text-xl [&_h3]:md:text-2xl [&_h3]:mt-8 [&_h3]:mb-3
  [&_p]:mb-6 [&_a]:text-sage-dark [&_a]:underline
  [&_img]:rounded-sm [&_img]:my-8
  [&_figure]:my-10 [&_figure_img]:my-0 [&_figure.portrait]:max-w-md [&_figure.portrait]:mx-auto [&_figcaption]:mt-3 [&_figcaption]:text-sm [&_figcaption]:text-charcoal-light
  [&_ul]:my-4 [&_ul]:list-disc [&_ul]:pl-6 [&_li]:my-2
  [&_table]:w-full [&_table]:my-8 [&_table]:border-collapse [&_table]:text-sm [&_table]:md:text-base
  [&_caption]:text-left [&_caption]:text-[11px] [&_caption]:font-medium [&_caption]:uppercase [&_caption]:tracking-[0.18em] [&_caption]:text-sage-dark [&_caption]:pb-3
  [&_th]:text-left [&_th]:font-medium [&_th]:text-charcoal [&_th]:border-b [&_th]:border-charcoal/20 [&_th]:py-3 [&_th]:pr-4 [&_th]:align-top [&_tbody_th]:border-charcoal/10
  [&_td]:border-b [&_td]:border-charcoal/10 [&_td]:py-3 [&_td]:pr-4 [&_td]:align-top`;

const plainText = (html: string) =>
  html
    .replace(/<[^>]+>/g, "")
    .replace(/&amp;/g, "&")
    .replace(/&(apos|#39|rsquo);/g, "'")
    .replace(/&quot;/g, '"')
    .trim();

// Guide layout: every <h2> gets an address for the contents list, and the article is cut in two
// where the booking block goes (above the heading named in `bookingBefore`, else the middle one).
function prepareGuide(slug: string, html: string, bookingBefore?: string) {
  const used = new Set<string>(["key-takeaways"]);
  const toc: TocItem[] = [];
  const withIds = html.replace(/<h2\b([^>]*)>([\s\S]*?)<\/h2>/g, (_m, attrs: string, inner: string) => {
    const text = plainText(inner);
    let id = text.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
    while (used.has(id)) id += "-2";
    used.add(id);
    toc.push({ id, text });
    return `<h2${attrs} id="${id}">${inner}</h2>`;
  });
  const target = bookingBefore
    ? toc.find((t) => t.text === bookingBefore)
    : toc.length >= 4
      ? toc[Math.ceil(toc.length / 2)]
      : undefined;
  if (bookingBefore && !target) {
    throw new Error(`blog post ${slug}: bookingBefore names the heading "${bookingBefore}", which the article does not have`);
  }
  if (!target) return { toc, before: withIds, after: "" };
  const cut = withIds.lastIndexOf("<h2", withIds.indexOf(`id="${target.id}"`));
  return { toc, before: withIds.slice(0, cut), after: withIds.slice(cut) };
}

// The client review an article quotes: the excerpt must be the client's exact words.
function articleReview(slug: string, review?: { name: string; excerpt: string }) {
  if (!review) return undefined;
  const testimonial = testimonials.find((t) => t.name === review.name);
  if (!testimonial || !testimonial.quote.includes(review.excerpt)) {
    throw new Error(`blog post ${slug}: the review excerpt is not word for word from ${review.name}'s review in src/lib/testimonials.ts`);
  }
  return { testimonial, excerpt: review.excerpt };
}

export async function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPostBySlug(slug);
  if (!post) return {};

  return {
    title: pageTitle(post.seoTitle || post.title),
    description:
      post.seoDescription || post.excerpt,
    alternates: {
      canonical: `https://tovyphotography.com/blog/${slug}`,
    },
    openGraph: {
      title: post.seoTitle || post.title,
      description: post.seoDescription || post.excerpt,
      url: `https://tovyphotography.com/blog/${slug}`,
      type: "article",
      publishedTime: post.date,
      modifiedTime: post.updated ?? post.date,
      authors: ["Gabi Tovy"],
      images: ogImages(post.image, post.imageAlt),
    },
  };
}

// Photos inside an article are written as plain <img> tags that point at the full-size file
// (about 800 KB each). Send them through the image resizer, so a phone gets a phone-sized file.
const ARTICLE_IMAGE_WIDTHS = [640, 828, 1200, 1920];
function resizeArticleImages(html: string) {
  return html.replace(/<img\s+src="(\/photos\/[^"]+\.(?:jpe?g|png))"/gi, (_tag, src: string) => {
    const at = (w: number) => `/_next/image?url=${encodeURIComponent(src)}&amp;w=${w}&amp;q=75`;
    const srcset = ARTICLE_IMAGE_WIDTHS.map((w) => `${at(w)} ${w}w`).join(", ");
    return `<img src="${at(1200)}" srcset="${srcset}" sizes="(max-width: 768px) 100vw, 768px"`;
  });
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const allPosts = getAllPosts();
  const currentIndex = allPosts.findIndex((p) => p.slug === slug);
  const prevPost = currentIndex < allPosts.length - 1 ? allPosts[currentIndex + 1] : null;
  const nextPost = currentIndex > 0 ? allPosts[currentIndex - 1] : null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    datePublished: post.date,
    dateModified: post.updated ?? post.date,
    author: personRef(),
    publisher: { ...businessRef(), logo: { "@type": "ImageObject", url: logoUrl } },
    url: `https://tovyphotography.com/blog/${slug}`,
    ...(post.image && {
      image: `https://tovyphotography.com${post.image}`,
    }),
  };

  const faqLd = post.faqs && post.faqs.length ? faqJsonLd(post.faqs) : null;
  // The featured image shows as the hero, except on posts that already place photos in the
  // article (the cost guides), so the same picture never shows twice.
  const isGuide = post.layout === "guide";
  // Guide articles open straight on the author and the quick answer; their photos sit in the text.
  const showHero = !isGuide && Boolean(post.image) && !/<img\s/i.test(post.content);
  const content = resizeArticleImages(post.content);
  const guide = isGuide ? prepareGuide(slug, content, post.bookingBefore) : null;
  const breadcrumbLd = breadcrumbJsonLd([
    { name: "Home", url: "https://tovyphotography.com" },
    { name: "Blog", url: "https://tovyphotography.com/blog" },
    { name: post.title, url: `https://tovyphotography.com/blog/${slug}` },
  ]);
  const review = isGuide ? articleReview(slug, post.review) : undefined;
  const headingText = (post.content.match(/<h[23][^>]*>[\s\S]*?<\/h[23]>/g) ?? [])
    .map((h) => h.replace(/<[^>]+>/g, "").trim().toLowerCase());
  const visibleFaqs = (post.faqs ?? []).filter(
    (f) => !headingText.includes(f.question.trim().toLowerCase())
  );

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbLd) }}
      />
      {faqLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd) }}
        />
      )}

      {/* Hero */}
      <section className="bg-rose/15 pt-32 pb-16 px-6 lg:px-8">
        <div className="mx-auto max-w-3xl">
          {/* Breadcrumb */}
          <nav className="mb-6 text-sm text-charcoal-light">
            <Link href="/blog" className="hover:text-sage-dark transition-colors">
              Blog
            </Link>
            <span className="mx-2">›</span>
            <span className="text-charcoal">{post.category}</span>
          </nav>

          {/* Header */}
          <header>
            <p className="text-xs font-medium uppercase tracking-wider text-sage mb-4">
              {isGuide ? post.category : `${post.category} · ${formatDate(post.date)}`}
            </p>
            <h1 className="font-[family-name:var(--font-cormorant)] text-4xl md:text-6xl lg:text-7xl text-charcoal leading-tight">
              {post.title}
            </h1>
          </header>
        </div>
      </section>

      {/* Article */}
      <article className="px-6 py-12 md:py-20 lg:px-8">
        <div className="mx-auto max-w-3xl">

          {showHero && post.image && (
            <figure
              className={`relative mb-12 w-full overflow-hidden rounded-sm bg-[#E8D5CE]/30 ${
                post.imagePortrait ? "mx-auto aspect-[2/3] max-w-sm" : "aspect-[4/3]"
              }`}
            >
              <Image
                src={post.image}
                alt={post.imageAlt ?? post.title}
                fill
                priority
                sizes={post.imagePortrait ? "(max-width: 640px) 100vw, 384px" : "(max-width: 768px) 100vw, 768px"}
                className="object-cover"
                style={post.imagePosition && !post.imagePortrait ? { objectPosition: post.imagePosition } : undefined}
              />
            </figure>
          )}

          {guide && (
            <>
              <ArticleAuthor published={post.date} updated={post.updated} />
              <ArticleSummary answer={post.answer} takeaways={post.takeaways} toc={guide.toc} topic={post.topic} />
            </>
          )}

          {post.showsPrices && (
            <p className="mb-8 text-xs uppercase tracking-wider text-charcoal-light">
              Prices current as of {formatLongDate(site.pricing.updated)}
            </p>
          )}

          {/* Content */}
          {guide ? (
            <>
              <div className={contentClass} dangerouslySetInnerHTML={{ __html: guide.before }} />
              {guide.after && <BookingBlock review={review} topic={post.topic} />}
              {guide.after && <div className={contentClass} dangerouslySetInnerHTML={{ __html: guide.after }} />}
            </>
          ) : (
            <div className={contentClass} dangerouslySetInnerHTML={{ __html: content }} />
          )}

          {/* FAQ: shown on the page (Google only credits FAQ answers people can see). Questions the
              post already answers under its own heading are skipped so nothing repeats. */}
          {visibleFaqs.length > 0 && (
            <section className="mt-16">
              <h2 className="font-[family-name:var(--font-cormorant)] text-charcoal text-2xl md:text-3xl mb-6">
                Common questions
              </h2>
              {visibleFaqs.map((f) => (
                <div key={f.question} className="mb-6">
                  <h3 className="font-[family-name:var(--font-cormorant)] text-charcoal text-xl md:text-2xl mb-2">
                    {f.question}
                  </h3>
                  <p className="text-charcoal-light leading-relaxed text-base md:text-lg">{f.answer}</p>
                </div>
              ))}
            </section>
          )}

          {isGuide && <ArticleBio updated={post.updated ?? post.date} />}

          {/* CTA */}
          <div className="mt-16 p-8 bg-[#E8D5CE]/30 text-center rounded-sm">
            <p className="font-[family-name:var(--font-cormorant)] text-2xl md:text-3xl text-charcoal mb-3">
              Ready to book your session?
            </p>
            <p className="text-charcoal-light mb-6 text-sm">
              I&apos;d love to capture your family&apos;s story.
            </p>
            <Link
              href="/contact"
              className="inline-block border border-charcoal bg-charcoal px-8 py-3 text-sm font-medium uppercase tracking-widest text-white transition-all hover:bg-transparent hover:text-charcoal"
            >
              Get in Touch
            </Link>
            {isGuide && (
              <div className="mt-7 flex justify-center">
                <GoogleRating />
              </div>
            )}
          </div>

          {/* Prev/Next navigation */}
          {(prevPost || nextPost) && (
            <div className="mt-16 pt-8 border-t border-charcoal/10 grid grid-cols-2 gap-8">
              {prevPost ? (
                <Link href={`/blog/${prevPost.slug}`} className="group">
                  <p className="text-xs uppercase tracking-wider text-charcoal-light mb-1">
                    ← Previous
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-lg text-charcoal group-hover:text-sage-dark transition-colors">
                    {prevPost.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
              {nextPost ? (
                <Link
                  href={`/blog/${nextPost.slug}`}
                  className="group text-right"
                >
                  <p className="text-xs uppercase tracking-wider text-charcoal-light mb-1">
                    Next →
                  </p>
                  <p className="font-[family-name:var(--font-cormorant)] text-lg text-charcoal group-hover:text-sage-dark transition-colors">
                    {nextPost.title}
                  </p>
                </Link>
              ) : (
                <div />
              )}
            </div>
          )}
        </div>
      </article>
    </>
  );
}
