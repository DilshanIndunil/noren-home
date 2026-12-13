import React from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Leaf,
  Sofa,
  Hammer,
  Truck,
  ShieldCheck,
  Tag,
  Award,
  Star,
} from "lucide-react";
import {
  CATEGORIES,
  getBestsellers,
  getProductBySlug,
  formatPrice,
} from "@/data/catalog";
import { JOURNAL_ARTICLES } from "@/data/journal";
import { SITE, TESTIMONIALS } from "@/data/site";
import { ProductCard } from "@/components/ProductCard";
import { HomeOfferCarousel } from "@/components/HomeOfferCarousel";
import { HomeFreshPicks } from "@/components/HomeFreshPicks";
import { HomeShopTheLook } from "@/components/HomeShopTheLook";

export default function HomePage() {
  const bestsellers = getBestsellers();
  const heroChairProduct = getProductBySlug("linnea-lounge-chair")!;
  const heroTableProduct = getProductBySlug("kalmar-two-tier-table")!;
  const homeJournal = JOURNAL_ARTICLES.slice(0, 3);

  return (
    <div className="flex flex-col bg-white">
      {/* =======================================================
          SECTION 1: HERO CARD (Exact BeetlePro split + swaying pendants)
         ======================================================= */}
      <section id="hero-section" className="w-full px-3 pb-10 pt-0 md:px-3 md:pb-14">
        <div className="relative mx-auto flex min-h-[640px] max-w-[1416px] flex-col overflow-hidden rounded-[28px] bg-[var(--surface)] lg:h-[min(calc(100vh-88px),820px)] lg:min-h-[680px] lg:flex-row">
          {/* Left Panel: Headline, Lead, CTA, 2 Mini Product Cards */}
          <div className="relative z-10 flex flex-col justify-center gap-10 px-6 pb-6 pt-10 sm:px-10 md:px-14 lg:w-[56%] lg:gap-14 lg:py-12 lg:pl-16 lg:pr-4">
            <div className="hero-content-enter flex flex-col items-start gap-5">
              <h1 className="font-display max-w-[560px] text-[42px] font-normal leading-[1.08] tracking-[-0.03em] text-[var(--ink)] sm:text-[54px] lg:text-[64px]">
                Crafted calm
                <br />– for every room
              </h1>
              <p className="max-w-[410px] text-[15px] leading-[1.55] text-[var(--muted)] sm:text-[16px]">
                {SITE.tagline}
              </p>
              <Link href="/shop" className="noren-btn noren-btn-primary mt-1">
                <span>Shop the collection</span>
                <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={1.75} />
              </Link>
            </div>

            {/* 2 Mini Product Cards */}
            <div className="hero-minis-enter flex flex-col gap-3.5 sm:flex-row sm:gap-4">
              {[heroChairProduct, heroTableProduct].map((item) => (
                <Link
                  key={item.slug}
                  href={`/products/${item.slug}`}
                  className="mini-card flex items-center gap-3.5 rounded-[16px] bg-white p-2.5 pr-4 shadow-[0_2px_12px_rgba(21,19,17,0.03)] transition-shadow hover:shadow-sm sm:w-[232px]"
                >
                  <div className="h-[76px] w-[76px] shrink-0 overflow-hidden rounded-[10px] bg-[var(--surface)]">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="mini-thumb h-full w-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 text-[14px] font-medium leading-[1.25] text-[var(--ink)]">
                      {item.name}
                    </p>
                    <p className="mt-1.5 flex items-baseline gap-1.5 text-[13px] tnum">
                      <span className="text-[var(--muted)]">From</span>
                      <span className="font-medium text-[var(--ink)]">
                        {formatPrice(item.price)}
                      </span>
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Right Panel: Hanging Swaying Pendants + Hero Chair */}
          <div className="relative flex min-h-[380px] flex-1 items-end justify-center overflow-hidden sm:min-h-[440px] lg:h-full lg:w-[44%]">
            {/* Hanging Matte Black Dome Pendants (Drop-in + 3.6s gentle pendulum sway) */}
            <div className="hero-pendant-drop pointer-events-none absolute -top-3 left-1/2 z-10 w-[200px] -translate-x-1/2 sm:w-[240px] lg:-top-4 lg:left-[44%] lg:w-[285px]">
              <div className="hero-pendant-sway">
                <img
                  src="/images/hero-pendants.jpg"
                  alt="Three matte black dome pendant lamps with warm brass interiors"
                  className="hero-pendant-mask h-auto w-full object-contain mix-blend-multiply"
                />
              </div>
            </div>

            {/* Hero Bouclé Lounge Chair (Slide-in from right x:40 -> 0) */}
            <div className="hero-chair-enter relative z-[5] mb-3 mt-36 w-[310px] sm:mt-44 sm:w-[420px] lg:mb-6 lg:mt-0 lg:-ml-20 lg:w-[560px]">
              <img
                src="/images/hero-chair.jpg"
                alt="Linnea curved ivory bouclé lounge chair with matte black legs"
                fetchPriority="high"
                className="hero-chair-mask h-auto w-full object-contain mix-blend-multiply"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 2: COMFORT IN EVERY CORNER (8 Bestseller Grid)
         ======================================================= */}
      <section className="w-full px-5 py-12 md:px-10 md:py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
          <div
            data-threshold="0.3"
            className="reveal-up flex items-center justify-between gap-4"
          >
            <h2 className="font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
              Comfort in every corner
            </h2>
            <Link href="/shop" className="noren-btn noren-btn-primary">
              Shop now
            </Link>
          </div>

          <div
            data-threshold="0.1"
            className="reveal-up grid grid-cols-2 gap-x-4 gap-y-7 md:grid-cols-4 md:gap-x-5 md:gap-y-8"
          >
            {bestsellers.map((product) => (
              <ProductCard key={product.slug} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 3: ABOUT US SPLIT + 4 FEATURE TILES
         ======================================================= */}
      <section className="w-full px-5 py-12 md:px-10 md:py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-12">
          <div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-16">
            {/* Editorial Walnut Bedroom Corner Photo */}
            <div
              data-threshold="0.2"
              className="reveal-scale-down overflow-hidden rounded-[16px] bg-[var(--surface)]"
            >
              <img
                src="/images/about-room.jpg"
                alt="Walnut-panelled bedroom corner with cream bouclé lounge chair and natural flax linen bed"
                loading="lazy"
                className="h-[280px] w-full object-cover sm:h-[360px]"
              />
            </div>

            {/* Right Story Copy */}
            <div data-threshold="0.3" className="reveal-up flex flex-col items-start gap-5">
              <p className="text-[13.5px] font-medium text-[var(--muted)]">About us</p>
              <h2 className="font-display text-[36px] font-normal leading-[1.12] tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
                Furniture with heart,
                <br />
                made for living
              </h2>
              <p className="max-w-[500px] text-[15px] leading-[1.6] text-[var(--muted)]">
                {SITE.brand} started in a small Minneapolis workshop with a simple conviction:
                furniture should be honest, comfortable, and built to last. Every piece is milled
                from solid hardwood and upholstered in natural textiles designed to soften with
                use and stay with you for decades.
              </p>
              <Link href="/about" className="noren-btn noren-btn-primary mt-1">
                Our story
              </Link>
            </div>
          </div>

          {/* 4 Feature Icon Tiles */}
          <div data-threshold="0.2" className="reveal-up grid grid-cols-2 gap-6 lg:grid-cols-4">
            {[
              { icon: Leaf, label: "Sustainable\nmaterials" },
              { icon: Sofa, label: "Designed for\neveryday living" },
              { icon: Hammer, label: "Crafted by\nreal makers" },
              { icon: Truck, label: "Free delivery\n& 30-day returns" },
            ].map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] bg-[var(--surface-warm)] text-[var(--ink)]">
                  <Icon className="h-[21px] w-[21px]" strokeWidth={1.5} />
                </div>
                <p className="whitespace-pre-line text-[14px] font-medium leading-[1.35] text-[var(--ink)]">
                  {label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 4: OFFER ZONE CAROUSEL
         ======================================================= */}
      <HomeOfferCarousel />

      {/* =======================================================
          SECTION 5: HOUSE BRAND / ATELIER 3-PANEL BANNER
         ======================================================= */}
      <section className="w-full px-5 py-10 md:px-10 md:py-14">
        <div className="mx-auto max-w-[1280px]">
          <div
            data-threshold="0.3"
            className="reveal-up grid grid-cols-1 overflow-hidden rounded-[16px] md:h-[320px] md:grid-cols-[1fr_1.15fr_1fr]"
          >
            {/* Left Vertical Room Photo */}
            <div
              data-threshold="0.2"
              className="reveal-scale-down h-[220px] overflow-hidden bg-[var(--surface)] md:h-full"
            >
              <img
                src="/images/atelier-living.jpg"
                alt="Sunlit living room with walnut panelling and linen sofa"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Center Warm Beige Atelier Card */}
            <div className="flex flex-col items-center justify-center gap-5 bg-[var(--surface-warm)] px-6 py-9 text-center md:py-8">
              <h2 className="font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--espresso)] lg:text-[34px]">
                {SITE.atelierName}
              </h2>
              <div className="h-px w-[160px] bg-[var(--ink-20)]" />
              <div className="flex items-start justify-center gap-6 sm:gap-8">
                {[
                  { icon: ShieldCheck, label: "5-year\nwarranty" },
                  { icon: Tag, label: "Honest\npricing" },
                  { icon: Award, label: "Built\nto last" },
                ].map(({ icon: Icon, label }) => (
                  <div key={label} className="flex flex-col items-center gap-2.5">
                    <span className="flex h-10 w-10 items-center justify-center rounded-full bg-white text-[var(--ink)]">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.6} />
                    </span>
                    <span className="whitespace-pre-line text-[12.5px] leading-[1.3] text-[var(--espresso)]">
                      {label}
                    </span>
                  </div>
                ))}
              </div>
              <Link href="/collections" className="noren-btn noren-btn-primary mt-1">
                Explore the collection
              </Link>
            </div>

            {/* Right Vertical Bedroom Photo */}
            <div
              data-threshold="0.2"
              className="reveal-scale-down hidden h-full overflow-hidden bg-[var(--surface)] md:block"
            >
              <img
                src="/images/atelier-bedroom.jpg"
                alt="Bright sunlit bedroom with solid walnut bed and crisp linen"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 6: FRESH PICKS (Staggered Short/Tall Carousel)
         ======================================================= */}
      <HomeFreshPicks />

      {/* =======================================================
          SECTION 7: SHOP THE LOOK (6 Hotspots + Room Strip)
         ======================================================= */}
      <HomeShopTheLook />

      {/* =======================================================
          SECTION 8: SHOP BY CATEGORY (3x2 Grid)
         ======================================================= */}
      <section className="w-full px-5 py-12 md:px-10 md:py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
          <div
            data-threshold="0.3"
            className="reveal-up flex items-center justify-between gap-4"
          >
            <h2 className="font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
              Shop by category
            </h2>
            <Link href="/collections" className="noren-btn noren-btn-primary">
              View all
            </Link>
          </div>

          <div
            data-threshold="0.15"
            className="reveal-up grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3"
          >
            {CATEGORIES.map((cat) => (
              <Link
                key={cat.slug}
                href={`/shop?category=${cat.slug}`}
                className="category-card flex flex-col rounded-[16px] bg-[var(--surface)] p-2 pb-4"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[10px] bg-[var(--surface-warm)]">
                  <img
                    src={cat.image}
                    alt={`${cat.name} furniture collection`}
                    loading="lazy"
                    className="cat-img h-full w-full object-cover"
                  />
                  <span className="cat-arrow-btn absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full shadow-xs">
                    <ArrowUpRight className="cat-arrow-icon h-4 w-4" strokeWidth={1.75} />
                  </span>
                </div>
                <div className="mt-3.5 flex items-baseline justify-between px-2">
                  <h4 className="font-display text-[18px] font-normal tracking-[-0.01em] text-[var(--ink)]">
                    {cat.name}
                  </h4>
                  <span className="text-[13.5px] text-[var(--muted)]">{cat.count} pieces</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 9: TESTIMONIALS ("Loved in 12,000 homes")
         ======================================================= */}
      <section className="w-full px-5 py-12 md:px-10 md:py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
          <div data-threshold="0.3" className="reveal-up">
            <p className="text-[13.5px] text-[var(--muted)]">4.9 average from 2,400 reviews</p>
            <h2 className="mt-2 font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
              Loved in 12,000 homes
            </h2>
          </div>

          <div data-threshold="0.15" className="reveal-up grid grid-cols-1 gap-5 md:grid-cols-3">
            {TESTIMONIALS.map((t) => (
              <article
                key={t.id}
                className="flex flex-col justify-between gap-7 rounded-[16px] border border-[var(--ink-10)] bg-white p-6 md:p-7"
              >
                <div className="flex flex-col gap-6">
                  <div className="flex items-center justify-between">
                    <span className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--surface-alt)] font-display text-[20px] font-semibold leading-none text-[var(--ink)]">
                      &rdquo;
                    </span>
                    <div
                      className="flex items-center gap-1 text-[var(--ink)]"
                      aria-label={`${t.rating} out of 5 stars`}
                    >
                      {Array.from({ length: t.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-3.5 w-3.5 fill-current"
                          strokeWidth={1.5}
                        />
                      ))}
                    </div>
                  </div>
                  <p className="text-[15px] leading-[1.6] text-[var(--ink)]">{t.quote}</p>
                </div>

                <div>
                  <p className="text-[14px] font-medium text-[var(--ink)]">{t.author}</p>
                  <p className="mt-0.5 text-[13px] text-[var(--muted)]">{t.location}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =======================================================
          SECTION 10: FROM THE JOURNAL (3-Col Editorial Grid)
         ======================================================= */}
      <section className="w-full px-5 py-12 md:px-10 md:py-14">
        <div className="mx-auto flex max-w-[1280px] flex-col gap-8 md:gap-10">
          <div
            data-threshold="0.3"
            className="reveal-up flex items-center justify-between gap-4"
          >
            <h2 className="font-display text-[30px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] md:text-[36px]">
              From the journal
            </h2>
            <Link href="/journal" className="noren-btn noren-btn-primary">
              View all
            </Link>
          </div>

          <div
            data-threshold="0.15"
            className="reveal-up grid grid-cols-1 gap-x-5 gap-y-10 md:grid-cols-3"
          >
            {homeJournal.map((post) => (
              <Link
                key={post.slug}
                href={`/journal/${post.slug}`}
                className="journal-card group flex flex-col gap-4"
              >
                <div className="aspect-[3/2] w-full overflow-hidden rounded-[16px] bg-[var(--surface)]">
                  <img
                    src={post.coverImage}
                    alt={post.title}
                    loading="lazy"
                    className="journal-img h-full w-full object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <div className="flex items-center gap-2 text-[13px] text-[var(--muted)]">
                    <span>{post.topic}</span>
                    <span className="h-1 w-1 rounded-full bg-[var(--muted)]" />
                    <span>{post.readTime}</span>
                  </div>
                  <h3 className="font-display text-[22px] font-normal leading-[1.25] tracking-[-0.015em] text-[var(--ink)] transition-colors group-hover:text-[var(--muted)] md:text-[24px]">
                    {post.title}
                  </h3>
                  <p className="line-clamp-2 text-[14px] leading-[1.55] text-[var(--muted)]">
                    {post.excerpt}
                  </p>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
