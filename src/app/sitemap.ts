import { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog-data";
import { getAllShoots } from "@/lib/gallery-data";
import { locationPages } from "@/lib/locations";
import { services, serviceSlugs } from "@/lib/services";
import { heroImages, defaultHero } from "@/lib/location-heroes";
import { site, defaultOgImage } from "@/lib/site";

// Image entries (<image:image>) list the photos on each page, so image search can find Gabi's own
// work for searches like "Tovy Photography Skokie newborn". ChatGPT's image searches for her name
// returned no tovyphotography.com photos on 2026-11-29 (0 of 807 results).
const abs = (src: string) => (src.startsWith("http") ? src : `${site.url}${src}`);
const imageList = (srcs: (string | null | undefined)[]) => [...new Set(srcs.filter((s): s is string => !!s).map(abs))];

// lastmod is only set where a page carries a real "last changed" date (blog posts, town pages).
// Stamping every page with the build time on each deploy teaches Google to ignore lastmod.
export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = site.url;
  const posts = getAllPosts();
  const shoots = getAllShoots();
  const covers = (category?: string) =>
    shoots.filter((s) => !category || s.category.toLowerCase() === category).map((s) => s.coverImage);

  const core: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: "weekly", priority: 1, images: imageList([defaultOgImage.url, ...covers()]) },
    { url: `${baseUrl}/about`, changeFrequency: "monthly", priority: 0.8, images: imageList(["/photos/gabi-portrait.jpg"]) },
    { url: `${baseUrl}/sessions`, changeFrequency: "monthly", priority: 0.9, images: imageList([defaultOgImage.url]) },
    { url: `${baseUrl}/gallery`, changeFrequency: "weekly", priority: 0.8, images: imageList(covers()) },
    ...["family", "newborn", "milestone", "event"].map((c) => ({
      url: `${baseUrl}/gallery/${c}`,
      changeFrequency: "weekly" as const,
      priority: 0.7,
      images: imageList(covers(c)),
    })),
    { url: `${baseUrl}/testimonials`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${baseUrl}/contact`, changeFrequency: "monthly", priority: 0.8 },
  ];

  const serviceEntries: MetadataRoute.Sitemap = serviceSlugs.map((slug) => ({
    url: `${baseUrl}/sessions/${slug}`,
    changeFrequency: "monthly",
    priority: 0.9,
    images: imageList([services[slug].heroImage, services[slug].featureImage?.src]),
  }));

  const locationEntries: MetadataRoute.Sitemap = Object.values(locationPages).map((page) => ({
    url: `${baseUrl}/locations/${page.slug}`,
    lastModified: new Date(page.updated),
    changeFrequency: "monthly",
    priority: 0.8,
    images: imageList([heroImages[page.slug] || defaultHero]),
  }));

  const blogEntries: MetadataRoute.Sitemap = [
    { url: `${baseUrl}/blog`, changeFrequency: "weekly", priority: 0.8 },
    ...posts.map((post) => ({
      url: `${baseUrl}/blog/${post.slug}`,
      lastModified: new Date(post.updated ?? post.date),
      changeFrequency: "monthly" as const,
      priority: 0.6,
      images: imageList([post.image]),
    })),
  ];

  const shootEntries: MetadataRoute.Sitemap = shoots.map((shoot) => ({
    url: `${baseUrl}/gallery/${shoot.category.toLowerCase()}/${shoot.slug}`,
    changeFrequency: "monthly",
    priority: 0.5,
    images: imageList([shoot.coverImage, ...shoot.images.map((img) => img.src)]),
  }));

  return [...core, ...serviceEntries, ...locationEntries, ...blogEntries, ...shootEntries];
}
