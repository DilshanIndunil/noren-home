import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Leaf, Hammer, ShieldCheck, Truck, ArrowUpRight } from "lucide-react";
import { SITE } from "@/data/site";
import { AnimatedCounter } from "@/components/AnimatedCounter";

export const metadata: Metadata = {
  title: "About NOREN HOME",
  description:
    "Since 2015, our Minneapolis furniture makers have built solid hardwood and natural-textile pieces meant to be lived with for decades.",
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      {/* Split Header */}
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">About {SITE.brand}</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            Made slowly, to be lived with
          </h1>
        </div>
        <p className="max-w-[420px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Since {SITE.foundedYear}, our makers in {SITE.workshopCity} have built solid wood
          furniture for real homes — honest materials, fair prices, and pieces meant to be kept
          for years.
        </p>
      </div>

      {/* Full-Width Workshop Hero Photograph */}
      <div className="reveal-scale-down mt-10 overflow-hidden rounded-[20px] bg-[var(--surface)]">
        <img
          src="/images/workshop-wide.jpg"
          alt="NOREN HOME solid wood furniture joinery workshop in Minneapolis"
          className="h-[300px] w-full object-cover sm:h-[460px] lg:h-[540px]"
        />
      </div>

      {/* Animated Workshop Milestones (rAF Scroll Counters — BeetlePro About parity) */}
      <section className="reveal-up-inner mt-12 grid grid-cols-2 gap-6 rounded-[20px] bg-[var(--surface)] p-7 sm:p-10 lg:grid-cols-4">
        <div>
          <p className="font-display text-[38px] font-normal leading-none tracking-[-0.03em] text-[var(--ink)] md:text-[48px]">
            <AnimatedCounter to={12000} suffix="+" />
          </p>
          <p className="mt-2.5 text-[14px] text-[var(--muted)]">Homes furnished across the US</p>
        </div>
        <div>
          <p className="font-display text-[38px] font-normal leading-none tracking-[-0.03em] text-[var(--ink)] md:text-[48px]">
            <AnimatedCounter to={100} suffix="%" />
          </p>
          <p className="mt-2.5 text-[14px] text-[var(--muted)]">FSC-certified solid hardwoods</p>
        </div>
        <div>
          <p className="font-display text-[38px] font-normal leading-none tracking-[-0.03em] text-[var(--ink)] md:text-[48px]">
            <AnimatedCounter to={28} />
          </p>
          <p className="mt-2.5 text-[14px] text-[var(--muted)]">Cabinetmakers &amp; upholsterers</p>
        </div>
        <div>
          <p className="font-display text-[38px] font-normal leading-none tracking-[-0.03em] text-[var(--ink)] md:text-[48px]">
            <AnimatedCounter to={5} suffix=" yr" formatThousands={false} />
          </p>
          <p className="mt-2.5 text-[14px] text-[var(--muted)]">Structural frame warranty</p>
        </div>
      </section>

      {/* Craft Philosophy Split */}
      <section className="mt-16 grid grid-cols-1 items-center gap-10 lg:grid-cols-2 lg:gap-16">
        <div className="reveal-up-inner flex flex-col gap-5">
          <p className="text-[13.5px] text-[var(--muted)]">Our approach</p>
          <h2 className="font-display text-[32px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[40px]">
            Solid joinery, zero shortcuts, direct from the workshop
          </h2>
          <p className="text-[15px] leading-[1.65] text-[var(--muted)]">
            Traditional furniture retail multiplies workshop costs by four before a sofa ever
            reaches your doorway. By milling our own white oak and walnut frames in Minneapolis
            and working directly with Belgian linen mills, we put the budget where it belongs:
            thicker solid timber, heavier fabrics, and quieter hardware.
          </p>
          <p className="text-[15px] leading-[1.65] text-[var(--muted)]">
            Every design begins with how a room actually feels at 7 a.m. and 9 p.m. Corners are
            gently eased by hand, finishes are zero-VOC hardwax oil so nothing off-gasses, and
            every cover or dowel can be refreshed years down the line.
          </p>
        </div>
        <div className="reveal-scale-down overflow-hidden rounded-[20px] bg-[var(--surface)]">
          <img
            src="/images/journal-wood.jpg"
            alt="Furniture maker hand-planing solid white oak plank"
            loading="lazy"
            className="h-[340px] w-full object-cover md:h-[400px]"
          />
        </div>
      </section>

      {/* 4 Core Pillars */}
      <section className="reveal-up-inner mt-16 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {[
          {
            icon: Leaf,
            title: "Traceable timber",
            desc: "Kiln-dried North American white oak, black walnut, and northern ash harvested from responsibly managed forests.",
          },
          {
            icon: Hammer,
            title: "Mortise & tenon",
            desc: "Traditional interlocking joinery and slotted brass cleats allow solid tabletops to breathe across decades.",
          },
          {
            icon: ShieldCheck,
            title: "Built to repair",
            desc: "Oil-rubbed wood and zip-off heavy linen casings mean everyday spills never end a piece's life.",
          },
          {
            icon: Truck,
            title: "White-glove care",
            desc: "Orders over $999 are carried in, assembled in your room of choice, and left completely free of packaging.",
          },
        ].map(({ icon: Icon, title, desc }) => (
          <div
            key={title}
            className="flex flex-col gap-4 rounded-[16px] border border-[var(--ink-10)] bg-white p-6"
          >
            <span className="flex h-11 w-11 items-center justify-center rounded-[12px] bg-[var(--surface-warm)] text-[var(--ink)]">
              <Icon className="h-5 w-5" strokeWidth={1.55} />
            </span>
            <h3 className="font-display text-[19px] font-normal text-[var(--ink)]">{title}</h3>
            <p className="text-[14px] leading-[1.6] text-[var(--muted)]">{desc}</p>
          </div>
        ))}
      </section>

      {/* Showroom CTA */}
      <section className="reveal-up-inner mt-16 flex flex-col items-start justify-between gap-6 rounded-[20px] bg-[var(--surface-warm)] p-8 md:flex-row md:items-center md:p-12">
        <div className="max-w-[540px]">
          <p className="text-[13.5px] text-[var(--muted)]">Visit our showroom</p>
          <h2 className="mt-2 font-display text-[28px] font-normal tracking-[-0.02em] text-[var(--ink)] md:text-[34px]">
            Sit, feel the oak grain, and take home swatches
          </h2>
          <p className="mt-2.5 text-[14.5px] text-[var(--muted)]">
            {SITE.showroomAddress} · {SITE.showroomHours}
          </p>
        </div>
        <div className="flex flex-wrap gap-3">
          <Link href="/shop" className="noren-btn noren-btn-primary">
            <span>Shop the collection</span>
            <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={1.75} />
          </Link>
          <Link href="/contact" className="noren-btn noren-btn-secondary bg-white">
            Book a visit
          </Link>
        </div>
      </section>
    </div>
  );
}
