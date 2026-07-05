import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getPost, getPosts } from "@/lib/blog";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import ChapterObserver from "@/components/ChapterObserver";
import PageFooter from "@/components/PageFooter";

export function generateStaticParams() {
  return getPosts().map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) return {};
  return {
    title: post.title,
    description: post.description,
    alternates: { canonical: `/blog/${post.slug}` },
    keywords: ["AI", "automation", "business", post.title],
    openGraph: {
      title: `${post.title} | Geni Clique`,
      description: post.description,
      url: `/blog/${post.slug}`,
      siteName: "Geni Clique",
      type: "article",
      locale: "en_AU",
      publishedTime: post.date,
      authors: ["Geni Clique"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${post.title} | Geni Clique`,
      description: post.description,
    },
  };
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.description,
    datePublished: post.date,
    author: { "@type": "Organization", name: "Geni Clique", url: "https://geniclique.com" },
    publisher: { "@type": "Organization", name: "Geni Clique" },
    mainEntityOfPage: `https://geniclique.com/blog/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ChapterObserver />
      <Nav />
      <main id="main">
        <article>
          <header data-bg="#030303" data-chapter="dark" className="pt-40 pb-16">
            <div className="container-site">
              <Reveal>
                <p className="mono-label">
                  <Link href="/blog" className="transition-colors hover:text-(--text-mid)">
                    Blog
                  </Link>{" "}
                  / {post.date} · {post.readingMinutes} min read
                </p>
              </Reveal>
              <SplitHeading as="h1" className="type-display-l mt-8 max-w-4xl text-(--text-hi)" immediate delay={0.2}>
                {post.title}
              </SplitHeading>
            </div>
          </header>
          <section data-bg="#060606" data-chapter="dark" className="pb-32">
            <div className="container-site">
              <div className="post-body max-w-2xl" dangerouslySetInnerHTML={{ __html: post.html }} />
              <div className="hairline-t mt-16 flex flex-wrap items-center justify-between gap-6 pt-10">
                <Link href="/blog" className="mono-label transition-colors hover:text-(--text-mid)">
                  ← All notes
                </Link>
                <Link href="/contact" className="pill-primary">
                  Book a Strategy Call
                </Link>
              </div>
            </div>
          </section>
        </article>
      </main>
      <PageFooter />
    </>
  );
}
