"use client";

import React, { useMemo, useState, useEffect } from "react";
import { useSearchParams, useRouter } from "next/navigation";
import { Search, X } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/data/catalog";
import { ProductCard } from "@/components/ProductCard";

const FILTER_CHIPS = [
  { slug: "all", label: "All" },
  ...CATEGORIES.map((c) => ({ slug: c.slug, label: c.name })),
];

export function ShopClient() {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCat = (searchParams.get("category") || "all").toLowerCase();
  const initialQuery = searchParams.get("q") || "";

  const [category, setCategory] = useState(initialCat);
  const [query, setQuery] = useState(initialQuery);

  useEffect(() => {
    setCategory((searchParams.get("category") || "all").toLowerCase());
    setQuery(searchParams.get("q") || "");
  }, [searchParams]);

  const handleSelectCategory = (slug: string) => {
    setCategory(slug);
    const params = new URLSearchParams();
    if (slug !== "all") params.set("category", slug);
    if (query.trim()) params.set("q", query.trim());
    const qs = params.toString();
    router.replace(qs ? `/shop?${qs}` : "/shop", { scroll: false });
  };

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return PRODUCTS.filter((p) => {
      const catMatch = category === "all" || p.category === category;
      if (!catMatch) return false;
      if (!q) return true;
      return (
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q)
      );
    });
  }, [category, query]);

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      {/* Split Header */}
      <div className="hero-content-enter flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">The full collection</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            Furniture for every room
          </h1>
        </div>
        <p className="max-w-[400px] text-[15px] leading-[1.55] text-[var(--muted)]">
          Sofas, tables, beds, lighting, and decor in solid wood and natural fabrics — with free
          white-glove delivery over $999.
        </p>
      </div>

      {/* Filter Chips + Inline Search Bar */}
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--ink-10)] py-6 lg:flex-row lg:items-center">
        <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0">
          {FILTER_CHIPS.map((chip) => {
            const active = category === chip.slug;
            return (
              <button
                key={chip.slug}
                type="button"
                onClick={() => handleSelectCategory(chip.slug)}
                className={`h-9 shrink-0 cursor-pointer rounded-full px-4 text-[13.5px] font-medium transition-colors duration-300 ${
                  active
                    ? "bg-[var(--ink)] text-white"
                    : "bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-warm)]"
                }`}
              >
                {chip.label}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:w-[270px]">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
            strokeWidth={1.75}
          />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search furniture"
            aria-label="Filter collection"
            className="h-10 w-full rounded-full bg-[var(--surface)] pl-10 pr-9 text-[13.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-1 focus:ring-[var(--ink-20)]"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label="Clear search"
              className="absolute right-3 top-1/2 -translate-y-1/2 cursor-pointer text-[var(--muted)] hover:text-[var(--ink)]"
            >
              <X className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      <div className="mt-8">
        {filtered.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-[20px] bg-[var(--surface)] px-6 py-16 text-center">
            <p className="font-display text-[22px] text-[var(--ink)]">
              No pieces match your filter
            </p>
            <p className="mt-2 max-w-[340px] text-[14px] text-[var(--muted)]">
              Try clearing your search or switching back to all rooms.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery("");
                handleSelectCategory("all");
              }}
              className="noren-btn noren-btn-primary mt-6"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 gap-x-4 gap-y-8 md:grid-cols-4 md:gap-x-5 md:gap-y-10">
            {filtered.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
