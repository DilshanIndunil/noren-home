import React from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of purchase, delivery, warranty, and site use for NOREN HOME.",
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
      <p className="text-[13.5px] text-[var(--muted)]">Legal · Updated October 2026</p>
      <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
        Terms of service
      </h1>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[var(--muted)]">
        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            1. Natural material variation
          </h2>
          <p className="mt-2.5">
            Every {SITE.brand} table, cabinet, and stone plinth is crafted from natural solid
            hardwood, travertine, and woven flax fibers. Subtle variations in oak grain figure,
            travertine veining, and linen slub are hallmarks of genuine materials rather than
            defects.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            2. Pricing &amp; promotions
          </h2>
          <p className="mt-2.5">
            All listed prices are in US dollars. Welcome discount codes (including {SITE.promoCode})
            apply once per order and cannot be combined with additional coupon codes.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            3. Structural warranty
          </h2>
          <p className="mt-2.5">
            Residential orders are backed by our 5-year structural warranty covering solid hardwood
            frames, mortise joinery, and hardware. Normal wear of textiles, commercial use, and
            outdoor exposure are excluded.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            4. Questions
          </h2>
          <p className="mt-2.5">
            Reach our Minneapolis studio at{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-[var(--ink)] underline underline-offset-4"
            >
              {SITE.email}
            </a>{" "}
            or {SITE.phone}.
          </p>
        </section>
      </div>
    </div>
  );
}
