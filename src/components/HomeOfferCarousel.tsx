"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { OFFER_BANNERS } from "@/data/site";
import { useDragScroll } from "@/hooks/useDragScroll";

export function HomeOfferCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  useDragScroll(trackRef);

  const syncButtons = () => {
    const el = trackRef.current;
    if (!el) return;
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  useEffect(() => {
    syncButtons();
    window.addEventListener("resize", syncButtons);
    return () => window.removeEventListener("resize", syncButtons);
  }, []);

  const scrollByStep = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.52);
    el.scrollBy({ left: dir * step, behavior: "smooth" });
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
            Offer zone
          </h2>
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollByStep(-1)}
              disabled={!canPrev}
              aria-label="Previous offer"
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
              aria-label="Next offer"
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

        {/* Horizontal Banner Track (threshold 0.15 verbatim + drag-to-scroll) */}
        <div
          ref={trackRef}
          data-threshold="0.15"
          onScroll={syncButtons}
          className="reveal-up no-scrollbar flex snap-x snap-mandatory gap-5 overflow-x-auto select-none"
        >
          {OFFER_BANNERS.map((banner) => (
            <Link
              key={banner.id}
              href={banner.href}
              className="offer-banner relative block h-[240px] w-[88%] shrink-0 snap-start overflow-hidden rounded-[16px] bg-[var(--espresso)] sm:h-[260px] md:w-[calc(50%-10px)]"
            >
              <img
                src={banner.image}
                alt={banner.title.replace("\n", " ")}
                className="offer-img absolute inset-0 h-full w-full object-cover"
              />
              {/* Verbatim BeetlePro left-to-right scrim */}
              <div
                className="absolute inset-0"
                style={{
                  background:
                    "linear-gradient(90deg, rgba(21,19,17,0.72) 0%, rgba(21,19,17,0.28) 68%, rgba(0,0,0,0) 100%)",
                }}
              />
              <div className="relative z-10 flex h-full max-w-[330px] flex-col justify-center px-7 py-6 sm:px-9">
                <h3 className="font-display whitespace-pre-line text-[28px] font-normal leading-[1.14] tracking-[-0.02em] text-white sm:text-[34px]">
                  {banner.title}
                </h3>
                <p className="mt-2.5 text-[13.5px] leading-[1.45] text-[var(--white-78)]">
                  {banner.subtitle}
                </p>
                <span className="offer-cta mt-5 inline-flex h-[38px] w-fit items-center justify-center rounded-full px-5 text-[13.5px] font-medium text-[var(--ink)]">
                  {banner.ctaLabel}
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
