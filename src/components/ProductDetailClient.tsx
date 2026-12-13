"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ChevronLeft,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  Truck,
  RefreshCcw,
  ShieldCheck,
  X,
  Check,
} from "lucide-react";
import { Product, formatPrice } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";
import { ProductCard } from "@/components/ProductCard";

export function ProductDetailClient({
  product,
  related,
}: {
  product: Product;
  related: Product[];
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted } = useStore();

  const [activeImage, setActiveImage] = useState(0);
  const [selectedFinish, setSelectedFinish] = useState<string>(product.finishes[0]?.name || "");
  const [selectedOption, setSelectedOption] = useState<string>(product.options[0] || "");
  const [qty, setQty] = useState(1);
  const [openAccordion, setOpenAccordion] = useState<string | null>("materials");
  const [fitModalOpen, setFitModalOpen] = useState(false);
  const [justAdded, setJustAdded] = useState(false);

  const saved = isWishlisted(product.slug);

  const nextImg = () => setActiveImage((prev) => (prev + 1) % product.gallery.length);
  const prevImg = () =>
    setActiveImage((prev) => (prev - 1 + product.gallery.length) % product.gallery.length);

  const handleAdd = () => {
    addToCart(product, selectedFinish, selectedOption, qty, true);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1800);
  };

  const handleBuyNow = () => {
    addToCart(product, selectedFinish, selectedOption, qty, false);
    router.push("/checkout");
  };

  const accordions = [
    { id: "materials", title: "Materials", body: product.materials },
    { id: "care", title: "Care instructions", body: product.care },
    {
      id: "shipping",
      title: "Delivery & returns",
      body: "Free white-glove delivery on orders over $999 across the contiguous US: our two-person crew places the piece in your room of choice, assembles it, and takes every scrap of packaging away. Not quite right? You have 30 days to return it.",
    },
  ];

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-6 md:px-10 md:pt-10">
      {/* Breadcrumb */}
      <nav
        aria-label="Breadcrumb"
        className="mb-6 flex items-center gap-2 text-[13px] text-[var(--muted)]"
      >
        <Link href="/" className="hover:text-[var(--ink)]">
          Home
        </Link>
        <span>/</span>
        <Link href={`/shop?category=${product.category}`} className="hover:text-[var(--ink)]">
          {product.categoryLabel}
        </Link>
        <span>/</span>
        <span className="text-[var(--ink)]">{product.name}</span>
      </nav>

      {/* Main 2-Column Product Stage */}
      <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.12fr_0.88fr] lg:gap-16">
        {/* Left Gallery */}
        <div className="flex flex-col gap-3.5">
          <div className="relative aspect-square w-full overflow-hidden rounded-[20px] bg-[var(--surface)]">
            <img
              src={product.gallery[activeImage] || product.image}
              alt={`${product.name} — view ${activeImage + 1}`}
              className="h-full w-full object-cover transition-opacity duration-300"
            />
            {product.badge && (
              <span className="absolute left-4 top-4 rounded-full bg-white px-3 py-1 text-[12px] font-medium text-[var(--ink)]">
                {product.badge}
              </span>
            )}
            {product.gallery.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={prevImg}
                  aria-label="Previous image"
                  className="absolute left-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-sm transition-transform hover:scale-105"
                >
                  <ChevronLeft className="h-4 w-4" strokeWidth={1.8} />
                </button>
                <button
                  type="button"
                  onClick={nextImg}
                  aria-label="Next image"
                  className="absolute right-4 top-1/2 flex h-10 w-10 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-white/95 text-[var(--ink)] shadow-sm transition-transform hover:scale-105"
                >
                  <ChevronRight className="h-4 w-4" strokeWidth={1.8} />
                </button>
                {/* Pill Indicator Dots */}
                <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-1.5 rounded-full bg-white/85 px-2.5 py-1.5">
                  {product.gallery.map((_, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setActiveImage(idx)}
                      aria-label={`View photo ${idx + 1}`}
                      className={`h-1.5 cursor-pointer rounded-full transition-all ${
                        idx === activeImage ? "w-5 bg-[var(--ink)]" : "w-1.5 bg-[var(--ink-24)]"
                      }`}
                    />
                  ))}
                </div>
              </>
            )}
          </div>

          {/* Thumbnail Strip */}
          {product.gallery.length > 1 && (
            <div className="flex gap-3">
              {product.gallery.map((src, idx) => (
                <button
                  key={`${src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  className={`h-[78px] w-[78px] cursor-pointer overflow-hidden rounded-[12px] border bg-[var(--surface)] transition-all ${
                    idx === activeImage
                      ? "border-[var(--ink)] ring-1 ring-[var(--ink)]"
                      : "border-transparent opacity-75 hover:opacity-100"
                  }`}
                >
                  <img
                    src={src}
                    alt={`${product.name} thumbnail ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Sticky Details Panel */}
        <div className="flex flex-col lg:sticky lg:top-[96px] lg:self-start">
          <p className="text-[13.5px] text-[var(--muted)]">{product.categoryLabel}</p>
          <h1 className="mt-1.5 font-display text-[32px] font-normal leading-[1.12] tracking-[-0.02em] text-[var(--ink)] md:text-[38px]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-baseline gap-2.5 tnum">
            <span className="font-display text-[24px] font-normal text-[var(--ink)]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[16px] text-[var(--muted)] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>

          <p className="mt-4 text-[15px] leading-[1.6] text-[var(--muted)]">{product.summary}</p>

          {/* Finish Swatches */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="text-[var(--muted)]">
                Finish: <strong className="font-medium text-[var(--ink)]">{selectedFinish}</strong>
              </span>
              <span className="text-[12.5px] text-[var(--accent-green)]">{product.leadTime}</span>
            </div>
            <div className="mt-3 flex items-center gap-3">
              {product.finishes.map((fin) => {
                const active = selectedFinish === fin.name;
                return (
                  <button
                    key={fin.name}
                    type="button"
                    onClick={() => setSelectedFinish(fin.name)}
                    title={fin.name}
                    aria-label={`Select finish ${fin.name}`}
                    className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border transition-all ${
                      active
                        ? "border-[var(--ink)] ring-2 ring-[var(--ink)] ring-offset-2"
                        : "border-[var(--ink-20)] hover:scale-105"
                    }`}
                    style={{ backgroundColor: fin.hex }}
                  />
                );
              })}
            </div>
          </div>

          {/* Option Pills + "Will it fit?" Modal Trigger */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-[13.5px]">
              <span className="text-[var(--muted)]">Choose an option</span>
              <button
                type="button"
                onClick={() => setFitModalOpen(true)}
                className="cursor-pointer text-[13px] font-medium text-[var(--ink)] underline underline-offset-4 hover:text-[var(--muted)]"
              >
                Will it fit?
              </button>
            </div>
            <div className="mt-3 flex flex-wrap gap-2">
              {product.options.map((opt) => {
                const active = selectedOption === opt;
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setSelectedOption(opt)}
                    className={`h-10 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors ${
                      active
                        ? "bg-[var(--ink)] text-white"
                        : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Qty Stepper + Add to Bag + Buy Now */}
          <div className="mt-7 flex flex-col gap-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-full bg-[var(--surface)] px-2">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="min-w-[30px] text-center text-[14px] font-medium tnum">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="noren-btn noren-btn-primary h-12 flex-1"
              >
                {justAdded ? (
                  <>
                    <Check className="h-4 w-4" />
                    <span>Added to bag</span>
                  </>
                ) : (
                  <span>Add to bag — {formatPrice(product.price * qty)}</span>
                )}
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="h-12 w-full cursor-pointer rounded-full bg-[var(--surface-warm)] text-[14px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-mid)]"
            >
              Buy now — secure checkout
            </button>

            <button
              type="button"
              onClick={() => toggleWishlist(product.slug)}
              className="mt-1 inline-flex w-fit cursor-pointer items-center gap-2 text-[13.5px] text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
            >
              <Heart className="h-4 w-4" strokeWidth={1.7} fill={saved ? "var(--ink)" : "none"} />
              <span>{saved ? "Saved in wishlist" : "Save for later"}</span>
            </button>
          </div>

          {/* 3 Trust Highlights */}
          <div className="mt-6 space-y-2.5 border-y border-[var(--ink-10)] py-5 text-[13.5px] text-[var(--muted)]">
            <div className="flex items-center gap-3">
              <Truck className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.6} />
              <span>Free white-glove delivery over $999</span>
            </div>
            <div className="flex items-center gap-3">
              <RefreshCcw className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.6} />
              <span>30-day home trial and easy returns</span>
            </div>
            <div className="flex items-center gap-3">
              <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--ink)]" strokeWidth={1.6} />
              <span>5-year structural warranty on every frame</span>
            </div>
          </div>

          {/* 3 Interactive Accordions */}
          <div className="divide-y divide-[var(--ink-10)] border-b border-[var(--ink-10)]">
            {accordions.map((acc) => {
              const isOpen = openAccordion === acc.id;
              return (
                <div key={acc.id}>
                  <button
                    type="button"
                    onClick={() => setOpenAccordion(isOpen ? null : acc.id)}
                    aria-expanded={isOpen}
                    className="flex w-full cursor-pointer items-center justify-between py-4 text-left"
                  >
                    <span className="font-display text-[16px] font-normal text-[var(--ink)]">
                      {acc.title}
                    </span>
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] transition-transform duration-400 ease-[cubic-bezier(0.28,1.22,0.5,1)]">
                      {isOpen ? (
                        <Minus className="h-3.5 w-3.5" />
                      ) : (
                        <Plus className="h-3.5 w-3.5" />
                      )}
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
                      <p className="pb-4 text-[14px] leading-[1.6] text-[var(--muted)]">
                        {acc.body}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Architectural Description & Specifications Card */}
      <section className="reveal-up-inner mt-16 rounded-[20px] bg-[var(--surface)] p-7 md:p-11">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr]">
          <div>
            <p className="text-[13px] font-medium text-[var(--muted)]">Design notes</p>
            <h2 className="mt-2 font-display text-[26px] font-normal tracking-[-0.02em] text-[var(--ink)]">
              Built for quiet daily living
            </h2>
            <p className="mt-4 max-w-[580px] text-[15px] leading-[1.65] text-[var(--muted)]">
              {product.description}
            </p>
          </div>
          <div className="rounded-[16px] bg-white p-6">
            <p className="text-[13px] font-medium text-[var(--muted)]">Specifications</p>
            <dl className="mt-4 divide-y divide-[var(--ink-10)] text-[14px]">
              <div className="flex justify-between py-2.5">
                <dt className="text-[var(--muted)]">Width</dt>
                <dd className="font-medium text-[var(--ink)] tnum">{product.dimensions.width}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[var(--muted)]">Depth</dt>
                <dd className="font-medium text-[var(--ink)] tnum">{product.dimensions.depth}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[var(--muted)]">Height</dt>
                <dd className="font-medium text-[var(--ink)] tnum">{product.dimensions.height}</dd>
              </div>
              {product.dimensions.seatHeight && (
                <div className="flex justify-between py-2.5">
                  <dt className="text-[var(--muted)]">Seat height</dt>
                  <dd className="font-medium text-[var(--ink)] tnum">
                    {product.dimensions.seatHeight}
                  </dd>
                </div>
              )}
              <div className="flex justify-between py-2.5">
                <dt className="text-[var(--muted)]">Weight</dt>
                <dd className="font-medium text-[var(--ink)] tnum">{product.dimensions.weight}</dd>
              </div>
              <div className="flex justify-between py-2.5">
                <dt className="text-[var(--muted)]">Clearance</dt>
                <dd className="text-right font-medium text-[var(--ink)]">
                  {product.dimensions.doorwayClearance}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </section>

      {/* Related Pieces */}
      <section className="mt-16">
        <div className="mb-8 flex items-center justify-between">
          <h2 className="font-display text-[28px] font-normal tracking-[-0.02em] text-[var(--ink)] md:text-[32px]">
            Pairs well with
          </h2>
          <Link href="/shop" className="noren-btn noren-btn-secondary">
            View all
          </Link>
        </div>
        <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {related.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      </section>

      {/* "Will it fit?" Dimensions Clearance Modal */}
      {fitModalOpen && (
        <div
          className="modal-scrim-in fixed inset-0 z-50 flex items-center justify-center p-4 modal-scrim"
          role="dialog"
          aria-modal="true"
          aria-label="Doorway clearance guide"
          onClick={() => setFitModalOpen(false)}
        >
          <div
            className="promo-rise-in relative w-full max-w-[460px] rounded-[20px] bg-white p-7 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setFitModalOpen(false)}
              aria-label="Close sizing sheet"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]"
            >
              <X className="h-4 w-4" />
            </button>
            <p className="text-[13px] text-[var(--muted)]">Delivery check</p>
            <h3 className="mt-1 font-display text-[24px] font-normal text-[var(--ink)]">
              Will {product.name} fit?
            </h3>
            <p className="mt-2.5 text-[14px] leading-[1.55] text-[var(--muted)]">
              Measure your narrowest doorway width, hallway turn, and elevator depth before
              delivery day.
            </p>
            <div className="mt-5 rounded-[14px] bg-[var(--surface)] p-4 text-[14px]">
              <div className="flex justify-between py-1.5">
                <span className="text-[var(--muted)]">Overall dimensions</span>
                <span className="font-medium text-[var(--ink)] tnum">
                  {product.dimensions.width} × {product.dimensions.depth} ×{" "}
                  {product.dimensions.height}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--ink-10)] py-1.5">
                <span className="text-[var(--muted)]">Minimum doorway</span>
                <span className="font-medium text-[var(--ink)]">
                  {product.dimensions.doorwayClearance}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setFitModalOpen(false)}
              className="noren-btn noren-btn-primary mt-6 w-full"
            >
              Got it
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
