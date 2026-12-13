import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Truck, RefreshCcw, ShieldCheck } from "lucide-react";

export const metadata: Metadata = {
  title: "Delivery & Returns",
  description:
    "White-glove delivery over $999, 30-day home trial returns, and 5-year structural warranty across every NOREN HOME piece.",
};

export default function ShippingReturnsPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Help</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            Delivery &amp; returns
          </h1>
        </div>
        <p className="max-w-[400px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Straightforward delivery windows, room-of-choice placement, and a calm 30-day return
          policy with zero guesswork.
        </p>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
        {[
          {
            icon: Truck,
            title: "Free white-glove over $999",
            body: "Two-person in-home placement, full assembly, leveling, and complete packaging removal on qualifying furniture orders.",
          },
          {
            icon: RefreshCcw,
            title: "30-day home trial",
            body: "Live with your furniture for 30 full days. Not quite right? We arrange pickup directly from your home.",
          },
          {
            icon: ShieldCheck,
            title: "5-year frame warranty",
            body: "Every solid oak, walnut, and ash frame, mortise joint, and suspension spring is covered for five residential years.",
          },
        ].map(({ icon: Icon, title, body }) => (
          <div key={title} className="rounded-[18px] bg-[var(--surface)] p-7">
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-white text-[var(--ink)]">
              <Icon className="h-5 w-5" strokeWidth={1.6} />
            </span>
            <h2 className="mt-4 font-display text-[21px] font-normal text-[var(--ink)]">{title}</h2>
            <p className="mt-2 text-[14.5px] leading-[1.6] text-[var(--muted)]">{body}</p>
          </div>
        ))}
      </div>

      <div className="mx-auto mt-14 max-w-[780px] space-y-8 text-[15.5px] leading-[1.7] text-[var(--muted)]">
        <section>
          <h2 className="font-display text-[24px] font-normal text-[var(--ink)]">
            Scheduling &amp; transit times
          </h2>
          <p className="mt-3">
            Lighting, side tables, and decor ship via insured parcel carrier within 2–4 business
            days. Sofas, beds, dining tables, and credenzas travel with our dedicated white-glove
            freight partners and arrive in 7–14 business days across the contiguous United States.
          </p>
        </section>

        <section>
          <h2 className="font-display text-[24px] font-normal text-[var(--ink)]">
            Returns &amp; exchanges
          </h2>
          <p className="mt-3">
            Reach out within 30 calendar days of delivery with your order ID. Small parcel pieces
            return free with a prepaid label. Oversized white-glove items carry a flat $95 return
            freight fee; full refunds process within five business days of inspection.
          </p>
        </section>

        <div className="pt-2">
          <Link href="/contact" className="noren-btn noren-btn-primary">
            Ask about delivery to your ZIP
          </Link>
        </div>
      </div>
    </div>
  );
}
