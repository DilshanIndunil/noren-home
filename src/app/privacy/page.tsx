import React from "react";
import type { Metadata } from "next";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "How NOREN HOME collects, uses, and protects your personal information.",
};

export default function PrivacyPage() {
  return (
    <div className="mx-auto max-w-[820px] px-5 pb-20 pt-10 md:px-10 md:pt-14">
      <p className="text-[13.5px] text-[var(--muted)]">Legal · Updated October 2026</p>
      <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
        Privacy policy
      </h1>

      <div className="mt-10 space-y-8 text-[15.5px] leading-[1.7] text-[var(--muted)]">
        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            1. Information we collect
          </h2>
          <p className="mt-2.5">
            When you browse {SITE.brand}, request material swatches, subscribe to our studio
            dispatch, or complete an order, we collect only the details needed to fulfill your
            request — such as your name, delivery address, email address, and order preferences.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            2. Local browser preferences
          </h2>
          <p className="mt-2.5">
            Your shopping bag, saved wishlist items, applied promo code, and recent order records
            are stored locally in your browser so your selections stay intact between visits. You
            can clear these items at any time from your bag or browser settings.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
            3. Zero data selling
          </h2>
          <p className="mt-2.5">
            We never sell, rent, or trade customer contact details to third-party brokers. Delivery
            information is shared strictly with our insured white-glove freight and parcel partners
            to schedule your arrival window.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">4. Contact</h2>
          <p className="mt-2.5">
            For privacy or data deletion requests, email{" "}
            <a
              href={`mailto:${SITE.email}`}
              className="font-medium text-[var(--ink)] underline underline-offset-4"
            >
              {SITE.email}
            </a>
            .
          </p>
        </section>
      </div>
    </div>
  );
}
