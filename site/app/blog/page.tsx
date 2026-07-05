import type { Metadata } from "next";
import Link from "next/link";
import { getPosts } from "@/lib/blog";
import Nav from "@/components/Nav";
import Reveal from "@/components/Reveal";
import SplitHeading from "@/components/SplitHeading";
import ChapterObserver from "@/components/ChapterObserver";
import PageFooter from "@/components/PageFooter";
import { seo } from "@/lib/seo";

export const metadata: Metadata = seo({
  title: "Blog — AI, Automation & Software Guides",
  description:
    "Plain-English guides on AI employees, business automation, n8n and modern software — written by the Australian studio that builds them.",
  path: "/blog",
  keywords: ["AI blog", "automation guides", "n8n vs Zapier", "AI employees", "AI for business"],
});

export default function BlogIndex() {
  const posts = getPosts();
  return (
    <>
      <ChapterObserver />
      <Nav />
      <main id="main">
        <section data-bg="#030303" data-chapter="dark" className="pt-40 pb-24">
          <div className="container-site">
            <Reveal>
              <p className="mono-label">Blog</p>
            </Reveal>
            <SplitHeading as="h1" className="type-display-xl mt-8 max-w-4xl text-(--text-hi)" immediate delay={0.2}>
              Notes from the <span className="hl">engine room</span>.
            </SplitHeading>
            <Reveal delay={200}>
              <p className="mt-8 max-w-xl text-lg leading-relaxed text-(--text-mid)">
                Plain-English guides on AI employees, automation, and modern software — written by the studio that
                builds them. No hype, no jargon, receipts where we have them.
              </p>
            </Reveal>
          </div>
        </section>
        <section data-bg="#060606" data-chapter="dark" className="pb-40">
          <div className="container-site">
            <ul className="hairline-t">
              {posts.map((p, i) => (
                <li key={p.slug} className="hairline-b">
                  <Reveal delay={i * 50}>
                    <Link href={`/blog/${p.slug}`} className="group grid gap-3 py-10 md:grid-cols-12 md:gap-6">
                      <p className="mono-label md:col-span-3">
                        {p.date} · {p.readingMinutes} min read
                      </p>
                      <div className="md:col-span-9">
                        <h2 className="type-display-m max-w-3xl text-(--text-hi) transition-transform duration-300 group-hover:translate-x-2">
                          {p.title}
                        </h2>
                        <p className="mt-3 max-w-2xl text-(--text-mid)">{p.description}</p>
                        <p className="mono-label mt-4 !text-(--text-low) transition-colors group-hover:!text-[#ffb829]">
                          Read the note →
                        </p>
                      </div>
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <PageFooter />
    </>
  );
}
