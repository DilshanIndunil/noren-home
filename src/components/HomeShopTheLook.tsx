"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import {
  SHOP_THE_LOOK_HOTSPOTS,
  getProductBySlug,
  formatPrice,
} from "@/data/catalog";
import { useDragScroll } from "@/hooks/useDragScroll";

export function HomeShopTheLook() {
  const [activeId, setActiveId] = useState<string | null>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  useDragScroll(stripRef);

  const roomProducts = SHOP_THE_LOOK_HOTSPOTS.map((hs) => ({
    hs,
    product: getProductBySlug(hs.productSlug),
  })).filter(
    (
      entry
    ): entry is {
      hs: (typeof SHOP_THE_LOOK_HOTSPOTS)[number];
      product: NonNullable<ReturnType<typeof getProductBySlug>>;
    } => Boolean(entry.product)
  );

  return (
    <section className="w-full px-5 py-12 md:px-10 md:py-14">
      <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
        {/* Header Row (threshold 0.3 verbatim) */}
        <div
          data-threshold="0.3"
          className="reveal-up flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end"
        >
          <div>
            <p className="text-[13.5px] text-[var(--muted)]">Shop the look</p>
            <h2 className="mt-2 font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
              The quiet living room
            </h2>
          </div>
          <Link href="/shop" className="noren-btn noren-btn-primary">
            Shop all furniture
          </Link>
        </div>

        {/* Full-Width Interactive Room Photo (threshold 0.2 scale 0.98->1) + 6 Pulsing Hotspots (threshold 0.3 scale 0.4->1 delay 0.35s) */}
        <div className="flex flex-col gap-5">
          <div
            data-threshold="0.2"
            className="reveal-scale-up relative aspect-[16/10] w-full overflow-hidden rounded-[20px] bg-[var(--surface)] md:aspect-[1.79/1]"
            onClick={() => setActiveId(null)}
          >
            <img
              src="/images/shop-look-room.jpg"
              alt="A calm living room featuring pebble grey three-seat sofa, matte black dome pendant, framed abstract print, carved stone side table with ceramic vases, and ivory bouclé lounge chair"
              loading="lazy"
              className="h-full w-full object-cover"
            />

            {/* Hotspots Layer (observed as full-room overlay at threshold 0.3 matching BeetlePro framer-f40x71) */}
            <div
              data-threshold="0.3"
              className="reveal-hotspot pointer-events-none absolute inset-0 z-20"
            >
              {roomProducts.map(({ hs, product }) => {
                const isOpen = activeId === hs.id;
                return (
                  <div
                    key={hs.id}
                    data-active={isOpen ? "true" : "false"}
                    className="hotspot-wrap hotspot-pin pointer-events-auto absolute z-20"
                    style={{
                      left: `${hs.xPercent}%`,
                      top: `${hs.yPercent}%`,
                      marginLeft: "-16px",
                      marginTop: "-16px",
                    }}
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveId((prev) => (prev === hs.id ? null : hs.id));
                    }}
                  >
                    {/* Trigger Pin (32x32) */}
                    <button
                      type="button"
                      aria-label={`Inspect ${product.name} — ${formatPrice(product.price)}`}
                      className="relative flex h-8 w-8 cursor-pointer items-center justify-center rounded-full"
                    >
                      {/* Continuous 2.2s Pulse Ring (scale 1 -> 1.7) */}
                      <span className="hotspot-pulse-ring pointer-events-none absolute inset-0 rounded-full border-2 border-white" />
                      {/* White Disc + Ink Dot */}
                      <span className="hotspot-disc relative flex h-7 w-7 items-center justify-center rounded-full bg-white shadow-[0_2px_10px_rgba(21,19,17,0.22)]">
                        <span className="h-2 w-2 rounded-full bg-[var(--ink)]" />
                      </span>
                    </button>

                    {/* Floating Product Popover Card */}
                    <Link
                      href={`/products/${product.slug}`}
                      onClick={(e) => e.stopPropagation()}
                      className={`hotspot-popover absolute z-30 hidden w-[236px] items-center gap-3 rounded-[14px] bg-white p-2.5 shadow-[0_16px_36px_-8px_rgba(21,19,17,0.22),0_1px_3px_rgba(21,19,17,0.1)] sm:flex ${
                        hs.cardPlacement === "left"
                          ? "right-10 top-1/2 -translate-y-1/2"
                          : hs.cardPlacement === "below"
                            ? "left-1/2 top-10 -translate-x-1/2"
                            : "left-10 top-1/2 -translate-y-1/2"
                      }`}
                    >
                      <div className="h-14 w-14 shrink-0 overflow-hidden rounded-[10px] bg-[var(--surface)]">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="h-full w-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="line-clamp-2 text-[13px] font-medium leading-[1.25] text-[var(--ink)]">
                          {product.name}
                        </p>
                        <div className="mt-1 flex items-center justify-between">
                          <span className="text-[13px] font-medium text-[var(--ink)] tnum">
                            {formatPrice(product.price)}
                          </span>
                          <span className="inline-flex items-center gap-0.5 text-[12px] text-[var(--muted)]">
                            View
                            <ArrowRight className="h-3 w-3" />
                          </span>
                        </div>
                      </div>
                    </Link>
                  </div>
                );
              })}
            </div>
          </div>

          {/* "Everything in this room" 6-piece Mini Card Strip (threshold 0.15 + drag-to-scroll) */}
          <div
            data-threshold="0.15"
            className="reveal-up flex flex-col gap-3.5 rounded-[20px] bg-[var(--surface)] p-5"
          >
            <div className="flex items-center justify-between">
              <p className="text-[14px] font-medium text-[var(--ink)]">Everything in this room</p>
              <span className="text-[13px] text-[var(--muted)]">{roomProducts.length} pieces</span>
            </div>
            <div
              ref={stripRef}
              className="no-scrollbar flex gap-3 overflow-x-auto pb-0.5 select-none"
            >
              {roomProducts.map(({ product }) => (
                <Link
                  key={product.slug}
                  href={`/products/${product.slug}`}
                  className="mini-card flex w-[236px] shrink-0 items-center gap-3.5 rounded-[16px] bg-white p-2.5 pr-4 transition-shadow hover:shadow-sm"
                >
                  <div className="h-[72px] w-[72px] shrink-0 overflow-hidden rounded-[10px] bg-[var(--surface)]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="mini-thumb h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-medium leading-[1.25] text-[var(--ink)]">
                      {product.name}
                    </p>
                    <p className="mt-1.5 flex items-baseline gap-1.5 text-[13px] tnum">
                      <span className="text-[var(--muted)]">From</span>
                      <span className="font-medium text-[var(--ink)]">
                        {formatPrice(product.price)}
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
