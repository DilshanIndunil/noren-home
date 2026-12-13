import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { JOURNAL_ARTICLES } from "@/data/journal";

export const metadata: Metadata = {
  title: "The Journal",
  description:
    "Notes on solid-wood craft, natural upholstery textiles, calm room styling, and long-term furniture care from our Minneapolis workshop.",
};

export default function JournalPage() {
  const [featured, ...rest] = JOURNAL_ARTICLES;

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      {/* Split Header */}
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Journal</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            The journal
          </h1>
        </div>
        <p className="max-w-[360px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Notes on craft, materials, styling, and care from our workshop.
        </p>
      </div>

      {/* Featured Story Split (BeetlePro Journal Cover hover: scale 1.06 + arrow rotate 45) */}
      <Link
        href={`/journal/${featured.slug}`}
        className="journal-card reveal-up-inner group mt-10 grid grid-cols-1 items-center gap-8 lg:grid-cols-[1.08fr_0.92fr] lg:gap-14"
      >
        <div className="aspect-[3/2] w-full overflow-hidden rounded-[20px] bg-[var(--surface)]">
          <img
            src={featured.coverImage}
            alt={featured.title}
            className="journal-img h-full w-full object-cover"
          />
        </div>
        <div className="flex flex-col items-start gap-3">
          <div className="flex items-center gap-2 text-[13.5px] text-[var(--muted)]">
            <span>{featured.topic}</span>
            <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
            <span>{featured.publishedAt}</span>
          </div>
          <h2 className="font-display text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] transition-colors group-hover:text-[var(--muted)] md:text-[38px]">
            {featured.title}
          </h2>
          <p className="max-w-[460px] text-[15px] leading-[1.6] text-[var(--muted)]">
            {featured.excerpt}
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)]">
            <span>Read the article</span>
            <ArrowUpRight className="journal-arrow h-4 w-4" strokeWidth={1.75} />
          </span>
        </div>
      </Link>

      {/* Remaining Articles Grid */}
      <div className="mt-14 border-t border-[var(--ink-10)] pt-12">
        <div className="grid grid-cols-1 gap-x-6 gap-y-12 md:grid-cols-3">
          {rest.map((post) => (
            <Link
              key={post.slug}
              href={`/journal/${post.slug}`}
              className="journal-card reveal-up-inner group flex flex-col gap-4"
            >
              <div className="aspect-[3/2] w-full overflow-hidden rounded-[16px] bg-[var(--surface)]">
                <img
                  src={post.coverImage}
                  alt={post.title}
                  loading="lazy"
                  className="journal-img h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-col gap-2">
                <div className="flex items-center gap-2 text-[13px] text-[var(--muted)]">
                  <span>{post.topic}</span>
                  <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
                  <span>{post.readTime}</span>
                </div>
                <h3 className="font-display text-[22px] font-normal leading-[1.25] tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--muted)]">
                  {post.title}
                </h3>
                <p className="text-[14px] leading-[1.55] text-[var(--muted)]">{post.excerpt}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
