import type { Metadata } from "next";

const SITE = "Geni Clique";

/**
 * Builds complete, consistent metadata for a page: title (branded via the
 * root template), description, canonical, OpenGraph, and Twitter card. The
 * root opengraph-image applies site-wide, so every page gets a share image.
 */
export function seo(opts: {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  type?: "website" | "article";
}): Metadata {
  const branded = `${opts.title} | ${SITE}`;
  return {
    title: opts.title,
    description: opts.description,
    keywords: opts.keywords,
    alternates: { canonical: opts.path },
    openGraph: {
      title: branded,
      description: opts.description,
      url: opts.path,
      siteName: SITE,
      type: opts.type ?? "website",
      locale: "en_AU",
    },
    twitter: {
      card: "summary_large_image",
      title: branded,
      description: opts.description,
    },
  };
}
