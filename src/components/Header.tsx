"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Search, Heart, ShoppingBag, User, Menu, X } from "lucide-react";
import { NAV_LINKS, POPULAR_SEARCHES, SITE } from "@/data/site";
import { PRODUCTS, formatPrice } from "@/data/catalog";
import { useStore } from "@/context/StoreContext";

export function Header() {
  const pathname = usePathname();
  const router = useRouter();
  const { itemCount, wishlist, setDrawerOpen } = useStore();

  const [query, setQuery] = useState("");
  const [searchOpen, setSearchOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [showBottomLine, setShowBottomLine] = useState(pathname !== "/");

  const searchWrapRef = useRef<HTMLDivElement>(null);

  // Verbatim BeetlePro Navigation Bottom Line scroll trigger:
  // On Home (/), hairline fades in (0.4s ease) when #hero-section leaves viewport; always visible on inner routes.
  useEffect(() => {
    if (pathname !== "/") {
      setShowBottomLine(true);
      return;
    }

    const hero = document.getElementById("hero-section");
    if (!hero) {
      setShowBottomLine(window.scrollY > 400);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setShowBottomLine(!entry.isIntersecting);
      },
      { threshold: 0 }
    );

    observer.observe(hero);
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    setMobileMenuOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (searchWrapRef.current && !searchWrapRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSearchOpen(false);
        setMobileMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, []);

  const searchResults = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return [];
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortSpec.toLowerCase().includes(q) ||
        p.materials.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = query.trim();
    setSearchOpen(false);
    router.push(q ? `/shop?q=${encodeURIComponent(q)}` : "/shop");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white">
      <div className="mx-auto flex h-[72px] max-w-[1440px] items-center justify-between gap-4 px-5 md:h-[76px] md:px-10">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="font-display shrink-0 text-[18px] font-medium tracking-[0.02em] text-[var(--ink)] md:text-[19px]"
        >
          {SITE.brand}
        </Link>

        {/* Center Desktop Nav */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-7 lg:flex">
          {NAV_LINKS.map((item) => {
            const active =
              item.href === "/"
                ? pathname === "/"
                : pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`nav-link text-[14px] font-medium ${
                  active ? "text-[var(--ink)]" : "text-[var(--ink)]"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Desktop Search Pill + Live Dropdown (nw-search-in entrance) */}
          <div ref={searchWrapRef} className="relative hidden md:block">
            <form onSubmit={handleSearchSubmit} className="relative flex items-center">
              <Search
                className="pointer-events-none absolute left-3.5 h-4 w-4 text-[var(--muted)]"
                strokeWidth={1.75}
              />
              <input
                type="search"
                value={query}
                onFocus={() => setSearchOpen(true)}
                onChange={(e) => {
                  setQuery(e.target.value);
                  setSearchOpen(true);
                }}
                placeholder="Search furniture"
                aria-label="Search furniture"
                className="h-[40px] w-[215px] rounded-full bg-[var(--surface)] pl-10 pr-4 text-[13.5px] text-[var(--ink)] outline-none transition-all duration-300 placeholder:text-[var(--muted)] focus:w-[250px] focus:ring-1 focus:ring-[var(--ink-20)]"
              />
            </form>

            {searchOpen && (
              <div
                data-lenis-prevent
                className="search-panel-in absolute right-0 top-[48px] z-50 w-[380px] overflow-hidden rounded-[18px] border border-[var(--ink-10)] bg-white shadow-xl"
              >
                {query.trim().length === 0 ? (
                  <div className="p-4">
                    <p className="mb-3 text-[12px] font-medium text-[var(--muted)]">
                      Popular searches
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {POPULAR_SEARCHES.map((chip) => (
                        <button
                          key={chip}
                          type="button"
                          onClick={() => setQuery(chip)}
                          className="cursor-pointer rounded-full border border-[var(--ink-10)] px-3 py-1.5 text-[13px] text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--surface)]"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  </div>
                ) : searchResults.length === 0 ? (
                  <div className="p-5 text-center">
                    <p className="text-[14px] text-[var(--muted)]">
                      No pieces matching &ldquo;{query}&rdquo;.
                    </p>
                    <Link
                      href="/shop"
                      onClick={() => setSearchOpen(false)}
                      className="mt-2 inline-block text-[13px] font-medium text-[var(--ink)] underline"
                    >
                      Browse all 20 pieces
                    </Link>
                  </div>
                ) : (
                  <div className="divide-y divide-[var(--ink-10)]">
                    <ul className="max-h-[340px] overflow-y-auto py-1">
                      {searchResults.map((p) => (
                        <li key={p.slug}>
                          <Link
                            href={`/products/${p.slug}`}
                            onClick={() => setSearchOpen(false)}
                            className="flex items-center gap-3 px-4 py-2.5 transition-colors hover:bg-[var(--surface)]"
                          >
                            <div className="h-12 w-12 shrink-0 overflow-hidden rounded-[8px] bg-[var(--surface)]">
                              <img
                                src={p.image}
                                alt={p.name}
                                className="h-full w-full object-cover"
                              />
                            </div>
                            <div className="min-w-0 flex-1">
                              <p className="truncate text-[14px] font-medium text-[var(--ink)]">
                                {p.name}
                              </p>
                              <p className="text-[12px] text-[var(--muted)]">{p.categoryLabel}</p>
                            </div>
                            <span className="text-[13px] font-medium text-[var(--ink)] tnum">
                              {formatPrice(p.price)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                    <button
                      type="button"
                      onClick={handleSearchSubmit}
                      className="w-full cursor-pointer bg-[var(--surface)] px-4 py-2.5 text-left text-[13px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface-warm)]"
                    >
                      View all results for &ldquo;{query}&rdquo; →
                    </button>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Wishlist Icon with vestra-wl-pop count animation */}
          <Link
            href="/wishlist"
            aria-label={`Saved pieces (${wishlist.length})`}
            className="relative flex h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] transition-colors duration-250 hover:bg-[var(--surface)]"
          >
            <Heart className="h-[19px] w-[19px]" strokeWidth={1.6} />
            {wishlist.length > 0 && (
              <span
                key={`wl-${wishlist.length}`}
                className="badge-pop absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--ink)] px-1 text-[10px] font-medium text-white tnum"
              >
                {wishlist.length}
              </span>
            )}
          </Link>

          {/* Bag Drawer Trigger with vestra-bag-pop count animation */}
          <button
            type="button"
            onClick={() => setDrawerOpen(true)}
            aria-label={`Open shopping bag (${itemCount})`}
            className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-[var(--ink)] transition-colors duration-250 hover:bg-[var(--surface)]"
          >
            <ShoppingBag className="h-[19px] w-[19px]" strokeWidth={1.6} />
            {itemCount > 0 && (
              <span
                key={`bag-${itemCount}`}
                className="badge-pop absolute right-0.5 top-0.5 flex h-4 min-w-[16px] items-center justify-center rounded-full bg-[var(--espresso)] px-1 text-[10px] font-medium text-white tnum"
              >
                {itemCount}
              </span>
            )}
          </button>

          {/* Orders / Account Icon */}
          <Link
            href="/orders"
            aria-label="Your orders"
            className="hidden h-9 w-9 items-center justify-center rounded-full text-[var(--ink)] transition-colors duration-250 hover:bg-[var(--surface)] sm:flex"
          >
            <User className="h-[19px] w-[19px]" strokeWidth={1.6} />
          </Link>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] transition-colors duration-250 hover:bg-[var(--surface-warm)] lg:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-[19px] w-[19px]" strokeWidth={1.7} />
            ) : (
              <Menu className="h-[19px] w-[19px]" strokeWidth={1.7} />
            )}
          </button>
        </div>
      </div>

      {/* Verbatim BeetlePro Scroll-Triggered Bottom Hairline (0.4s cubic-bezier(0.44,0,0.56,1)) */}
      <div
        aria-hidden="true"
        data-nav-line={showBottomLine ? "visible" : "hidden"}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-px bg-[var(--ink-10)] transition-opacity duration-[400ms] ease-[cubic-bezier(0.44,0,0.56,1)]"
        style={{ opacity: showBottomLine ? 1 : 0 }}
      />

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="mobile-menu-in border-t border-[var(--ink-10)] bg-white px-5 pb-6 pt-4 lg:hidden">
          <form onSubmit={handleSearchSubmit} className="relative mb-4">
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
              strokeWidth={1.75}
            />
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search furniture"
              className="h-11 w-full rounded-full bg-[var(--surface)] pl-10 pr-4 text-[14px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
            />
          </form>
          <nav className="flex flex-col divide-y divide-[var(--ink-10)]">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-3.5 font-display text-[17px] text-[var(--ink)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className="py-3.5 font-display text-[17px] text-[var(--ink)]"
            >
              Your orders
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
