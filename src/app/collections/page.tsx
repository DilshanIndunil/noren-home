import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { CATEGORIES } from "@/data/catalog";

export const metadata: Metadata = {
  title: "Collections — Six Rooms, One Calm Look",
  description:
    "Explore NOREN HOME room collections — Living, Dining, Bedroom, Lighting, Storage, and Decor crafted in solid oak, walnut, and natural textiles.",
};

export default function CollectionsPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      {/* Split Header */}
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Shop by room</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            Six rooms, one calm look
          </h1>
        </div>
        <p className="max-w-[400px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Every piece is designed to work with the rest, so your living room, dining room, and
          bedroom all feel like the same home.
        </p>
      </div>

      {/* 3x2 Editorial Grid */}
      <div className="mt-10 grid grid-cols-1 gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/shop?category=${cat.slug}`}
            className="collection-item reveal-up-inner group flex flex-col gap-4"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-[16px] bg-[var(--surface)]">
              <img
                src={cat.image}
                alt={`${cat.name} room collection`}
                loading="lazy"
                className="col-img h-full w-full object-cover"
              />
            </div>
            <div className="flex flex-col gap-2">
              <div className="flex items-baseline justify-between">
                <h2 className="font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)]">
                  {cat.name}
                </h2>
                <span className="text-[13px] text-[var(--muted)]">{cat.count} pieces</span>
              </div>
              <p className="text-[14.5px] leading-[1.55] text-[var(--muted)]">
                {cat.description}
              </p>
              <span className="mt-1 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ink)]">
                <span>Shop the collection</span>
                <ArrowUpRight className="col-arrow h-4 w-4" strokeWidth={1.75} />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
