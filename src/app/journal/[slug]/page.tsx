import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { JOURNAL_ARTICLES, getJournalBySlug } from "@/data/journal";

export function generateStaticParams() {
  return JOURNAL_ARTICLES.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) return { title: "Article Not Found" };
  return {
    title: article.title,
    description: article.excerpt,
    openGraph: {
      title: `${article.title} — NOREN HOME Journal`,
      description: article.excerpt,
      images: [article.coverImage],
    },
  };
}

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getJournalBySlug(slug);
  if (!article) notFound();

  const more = JOURNAL_ARTICLES.filter((a) => a.slug !== article.slug).slice(0, 3);

  return (
    <article className="mx-auto max-w-[1280px] px-5 pb-16 pt-8 md:px-10 md:pt-12">
      <Link
        href="/journal"
        className="inline-flex items-center gap-2 text-[13.5px] font-medium text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
      >
        <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
        <span>Back to journal</span>
      </Link>

      {/* Header */}
      <header className="mx-auto mt-8 max-w-[820px]">
        <div className="flex flex-wrap items-center gap-2 text-[13.5px] text-[var(--muted)]">
          <span>{article.topic}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
          <span>{article.readTime}</span>
          <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
          <span>{article.publishedAt}</span>
        </div>
        <h1 className="mt-3 font-display text-[36px] font-normal leading-[1.12] tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
          {article.title}
        </h1>
        <p className="mt-4 text-[17px] leading-[1.6] text-[var(--muted)]">{article.excerpt}</p>
        <p className="mt-5 text-[13.5px] text-[var(--ink)]">
          By <span className="font-medium">{article.author}</span> ·{" "}
          <span className="text-[var(--muted)]">{article.authorRole}</span>
        </p>
      </header>

      {/* Hero Cover */}
      <div className="mx-auto mt-9 max-w-[980px] overflow-hidden rounded-[20px] bg-[var(--surface)]">
        <img
          src={article.coverImage}
          alt={article.title}
          className="aspect-[16/10] w-full object-cover"
        />
      </div>

      {/* Body Prose */}
      <div className="mx-auto mt-12 max-w-[720px] space-y-10">
        {article.sections.map((sec) => (
          <section key={sec.heading} className="space-y-4">
            <h2 className="font-display text-[24px] font-normal leading-[1.25] tracking-[-0.015em] text-[var(--ink)] md:text-[28px]">
              {sec.heading}
            </h2>
            {sec.paragraphs.map((p, idx) => (
              <p key={idx} className="text-[16px] leading-[1.75] text-[var(--muted)]">
                {p}
              </p>
            ))}
          </section>
        ))}

        {/* Studio Takeaway Box */}
        <div className="rounded-[16px] bg-[var(--surface)] p-6 md:p-8">
          <p className="text-[12.5px] font-medium uppercase tracking-[0.06em] text-[var(--muted)]">
            Workshop takeaway
          </p>
          <p className="mt-2 font-display text-[20px] font-normal leading-[1.4] text-[var(--ink)]">
            {article.takeaway}
          </p>
        </div>
      </div>

      {/* More Stories */}
      <section className="mt-16 border-t border-[var(--ink-10)] pt-12">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-[28px] font-normal tracking-[-0.02em] text-[var(--ink)]">
            More from the journal
          </h2>
          <Link href="/journal" className="noren-btn noren-btn-secondary">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          {more.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="journal-card group flex flex-col gap-3.5"
            >
              <div className="aspect-[3/2] overflow-hidden rounded-[16px] bg-[var(--surface)]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="journal-img h-full w-full object-cover"
                />
              </div>
              <p className="text-[13px] text-[var(--muted)]">
                {post.topic} · {post.readTime}
              </p>
              <h3 className="font-display text-[20px] font-normal leading-[1.25] text-[var(--ink)] group-hover:text-[var(--muted)]">
                {post.title}
              </h3>
            </Link>
          ))}
        </div>
      </section>
    </article>
  );
}
