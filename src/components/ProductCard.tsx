"use client";

import React from "react";
import Link from "next/link";
import { Heart, Plus } from "lucide-react";
import { Product, formatPrice } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function ProductCard({ product }: { product: Product }) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const saved = isWishlisted(product.slug);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, product.finishes[0]?.name, product.options[0], 1, true);
  };

  const handleToggleSave = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.slug);
  };

  return (
    <article className="product-card group relative flex flex-col">
      <Link href={`/products/${product.slug}`} className="flex flex-col gap-3">
        {/* Square Media Container */}
        <div className="relative aspect-square w-full overflow-hidden rounded-[12px] bg-[var(--surface)]">
          {/* Primary Studio Image */}
          <img
            src={product.image}
            alt={product.name}
            loading="lazy"
            className="h-full w-full object-cover"
          />

          {/* Secondary Room/Lifestyle Hover Crossfade Image (0.55s opacity + scale 1.04) */}
          <img
            src={product.hoverImage}
            alt={`${product.name} in styled interior`}
            loading="lazy"
            className="hover-photo absolute inset-0 h-full w-full object-cover"
          />

          {/* Top-Left Badge */}
          {product.badge && (
            <span className="absolute left-3 top-3 z-10 rounded-full bg-white px-2.5 py-1 text-[12px] font-medium leading-none text-[var(--ink)]">
              {product.badge}
            </span>
          )}

          {/* Top-Right Wishlist Heart (with vestra-wl-pop feedback) */}
          <button
            type="button"
            onClick={handleToggleSave}
            aria-label={saved ? `Remove ${product.name} from saved` : `Save ${product.name}`}
            className="absolute right-3 top-3 z-10 flex h-[34px] w-[34px] cursor-pointer items-center justify-center rounded-full bg-white text-[var(--ink)] shadow-xs transition-all duration-250 hover:scale-105 hover:text-[var(--espresso)]"
          >
            <Heart
              key={saved ? "saved" : "unsaved"}
              className={`h-4 w-4 ${saved ? "badge-pop" : ""}`}
              strokeWidth={1.7}
              fill={saved ? "var(--ink)" : "none"}
            />
          </button>

          {/* Bottom Quick Add Pill (bottom 4px -> 12px, opacity 0 -> 1 on hover) */}
          <button
            type="button"
            onClick={handleQuickAdd}
            className="quick-add-pill absolute inset-x-3 z-10 flex h-10 cursor-pointer items-center justify-center gap-2 rounded-full bg-[var(--ink)] px-4 text-[13px] font-medium text-white"
          >
            <Plus className="h-3.5 w-3.5" strokeWidth={2} />
            <span>Add to bag</span>
          </button>
        </div>

        {/* Info Block */}
        <div className="flex flex-col gap-1">
          <h3 className="font-sans line-clamp-2 text-[15px] font-medium leading-[1.3] text-[var(--ink)]">
            {product.name}
          </h3>
          <p className="text-[13.5px] leading-[1.3] text-[var(--muted)]">
            {product.categoryLabel}
          </p>
          <div className="mt-0.5 flex items-baseline gap-2 tnum">
            <span className="text-[14.5px] font-medium text-[var(--ink)]">
              {formatPrice(product.price)}
            </span>
            {product.compareAtPrice && (
              <span className="text-[13px] text-[var(--muted)] line-through">
                {formatPrice(product.compareAtPrice)}
              </span>
            )}
          </div>
        </div>
      </Link>
    </article>
  );
}
