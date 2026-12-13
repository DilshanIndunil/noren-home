"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { getFreshPicks, formatPrice } from "@/data/catalog";
import { SITE } from "@/data/site";
import { useDragScroll } from "@/hooks/useDragScroll";

export function HomeFreshPicks() {
  const picks = getFreshPicks();
  const trackRef = useRef<HTMLDivElement>(null);

  // Verbatim BeetlePro Nr() sliding thumb progress bar state: { size, offset }
  const [thumb, setThumb] = useState({ size: 0.38, offset: 0 });
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useDragScroll(trackRef);

  const syncScroll = () => {
    const el = trackRef.current;
    if (!el) return;
    const max = el.scrollWidth - el.clientWidth;
    const size = el.scrollWidth > 0 ? Math.min(1, el.clientWidth / el.scrollWidth) : 1;
    const offset = max > 0 ? Math.min(1, Math.max(0, el.scrollLeft / max)) : 0;
    setThumb({ size, offset });
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft < max - 4);
  };

  useEffect(() => {
    syncScroll();
    const t = window.setTimeout(syncScroll, 400);
    window.addEventListener("resize", syncScroll);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("resize", syncScroll);
    };
  }, []);

  const scrollByStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * Math.max(300, el.clientWidth * 0.52), behavior: "smooth" });
  };

  return (
    <section className="w-full px-5 py-12 md:px-10 md:py-14">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
        {/* Header Row (threshold 0.3 verbatim) */}
        <div
          data-threshold="0.3"
          className="reveal-up flex items-center justify-between gap-4"
        >
          <h2 className="font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
            {SITE.brand} fresh picks
          </h2>
          <Link href="/shop" className="noren-btn noren-btn-primary">
            View all
          </Link>
        </div>

        {/* Staggered Short / Tall Alternating Horizontal Track (threshold 0.15 + drag-to-scroll) */}
        <div
          ref={trackRef}
          data-threshold="0.15"
          onScroll={syncScroll}
          className="reveal-up no-scrollbar flex snap-x snap-mandatory items-start gap-5 overflow-x-auto pb-1 select-none"
        >
          {picks.map((item, idx) => {
            const isTall = item.freshPickTall ?? idx % 2 === 1;
            return (
              <Link
                key={item.slug}
                href={`/products/${item.slug}`}
                className="pick-card group flex w-[76%] shrink-0 snap-start flex-col gap-3 sm:w-[44%] lg:w-[calc(25%-15px)]"
              >
                <div
                  className={`w-full overflow-hidden rounded-[16px] bg-[var(--surface)] ${
                    isTall ? "aspect-[4/5]" : "aspect-square"
                  }`}
                >
                  <img
                    src={item.freshPickImage || item.image}
                    alt={item.name}
                    className="pick-img h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-0.5">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[13.5px] text-[var(--muted)]">{item.categoryLabel}</span>
                    <span className="text-[14.5px] font-medium text-[var(--ink)] tnum">
                      {formatPrice(item.price)}
                    </span>
                  </div>
                  <p className="text-[15px] font-medium text-[var(--ink)]">{item.name}</p>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Bottom Sliding Thumb Progress Bar + Arrows (Verbatim Nr() + Or() Carousel Controls) */}
        <div className="flex items-center gap-6">
          <div className="relative h-[2px] flex-1 overflow-hidden rounded-full bg-[var(--surface-warm)]">
            <div
              className="absolute inset-y-0 rounded-full bg-[var(--ink)]"
              style={{
                left: `${(thumb.offset * (1 - thumb.size) * 100).toFixed(2)}%`,
                width: `${(thumb.size * 100).toFixed(2)}%`,
                transition: "left 0.12s linear, width 0.3s ease",
              }}
            />
          </div>
          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Scroll fresh picks left"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-350 ${
                canPrev
                  ? "cursor-pointer bg-[var(--ink)] text-white hover:bg-[var(--espresso)]"
                  : "cursor-default bg-[var(--surface)] text-[var(--ink)] opacity-45"
              }`}
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.7} />
            </button>
            <button
              type="button"
              onClick={() => scrollByStep(1)}
              disabled={!canNext}
              aria-label="Scroll fresh picks right"
              className={`flex h-10 w-10 items-center justify-center rounded-full transition-all duration-350 ${
                canNext
                  ? "cursor-pointer bg-[var(--ink)] text-white hover:bg-[var(--espresso)]"
                  : "cursor-default bg-[var(--surface)] text-[var(--ink)] opacity-45"
              }`}
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
