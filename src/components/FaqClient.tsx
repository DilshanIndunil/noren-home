"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Plus, Minus } from "lucide-react";
import { FAQ_ITEMS } from "@/data/site";

export function FaqClient() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Help</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            Frequently asked questions
          </h1>
        </div>
        <p className="max-w-[400px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Straightforward answers on solid hardwood care, swatch requests, white-glove delivery,
          and our 30-day home trial.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-[820px] divide-y divide-[var(--ink-10)] border-b border-[var(--ink-10)]">
        {FAQ_ITEMS.map((item, idx) => {
          const isOpen = openIdx === idx;
          return (
            <div key={item.question}>
              <button
                type="button"
                onClick={() => setOpenIdx(isOpen ? null : idx)}
                aria-expanded={isOpen}
                className="flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left"
              >
                <div>
                  <span className="text-[12px] text-[var(--muted)]">{item.category}</span>
                  <h2 className="mt-1 font-display text-[20px] font-normal leading-[1.3] text-[var(--ink)]">
                    {item.question}
                  </h2>
                </div>
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]">
                  {isOpen ? <Minus className="h-4 w-4" /> : <Plus className="h-4 w-4" />}
                </span>
              </button>
              <div
                className="grid transition-[grid-template-rows,opacity] duration-[400ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
                style={{
                  gridTemplateRows: isOpen ? "1fr" : "0fr",
                  opacity: isOpen ? 1 : 0,
                }}
              >
                <div className="overflow-hidden">
                  <p className="pb-6 text-[15px] leading-[1.65] text-[var(--muted)]">
                    {item.answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      <div className="mx-auto mt-12 flex max-w-[820px] flex-col items-start justify-between gap-4 rounded-[18px] bg-[var(--surface)] p-7 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-[20px] text-[var(--ink)]">Still deciding on a piece?</p>
          <p className="mt-1 text-[14px] text-[var(--muted)]">
            Ask our Minneapolis workshop team about sizing, fabrics, or lead times.
          </p>
        </div>
        <Link href="/contact" className="noren-btn noren-btn-primary">
          Contact studio
        </Link>
      </div>
    </div>
  );
}
