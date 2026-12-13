"use client";

import React from "react";
import Link from "next/link";
import { Heart } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

export default function WishlistPage() {
  const { wishlist } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.slug));

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--ink-10)] pb-8 sm:flex-row sm:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Saved pieces</p>
          <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
            Wishlist
          </h1>
        </div>
        <p className="text-[14px] text-[var(--muted)]">
          {savedProducts.length} {savedProducts.length === 1 ? "piece" : "pieces"} saved
        </p>
      </div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-[20px] bg-[var(--surface)] px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--muted)]">
            <Heart className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h2 className="mt-5 font-display text-[24px] font-normal text-[var(--ink)]">
            Nothing saved yet
          </h2>
          <p className="mt-2 max-w-[340px] text-[14.5px] text-[var(--muted)]">
            Tap the heart on any piece to keep a quiet shortlist while you plan your room.
          </p>
          <Link href="/shop" className="noren-btn noren-btn-primary mt-6">
            Explore the collection
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5">
          {savedProducts.map((p) => (
            <ProductCard key={p.slug} product={p} />
          ))}
        </div>
      )}
    </div>
  );
}
