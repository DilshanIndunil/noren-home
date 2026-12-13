# NOREN HOME — Architectural Solid Wood Furniture Flagship

An editorial Scandinavian-inspired architectural furniture storefront built with **Next.js 15**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Bun**.

## Highlights

- **38 Static & Dynamic Routes:** Home (`/`), Filterable Shop (`/shop`), Room Collections (`/collections`), 20 Individual Product Pages (`/products/[slug]`), Full Journal (`/journal` & `/journal/[slug]`), Workshop About Page (`/about`) with scroll-triggered animated stat counters, Interactive Cart (`/cart`), Wishlist (`/wishlist`), Checkout (`/checkout`), Orders (`/orders`), Contact (`/contact`), FAQ (`/faq`), Shipping & Returns (`/shipping-returns`), Privacy (`/privacy`), Terms (`/terms`), and custom 404.
- **Full E-Commerce Interactivity:** Instant live search dropdown with popular search chips, persistent Cart Drawer with live free-delivery progress & promo code support (`NOREN10`), dual-image hover crossfade product cards with quick-add pill reveal, finish swatches + option selectors + *"Will it fit?"* doorway clearance modal, and an interactive 6-hotspot *Shop the Look* room showcase.
- **Bespoke Photography & Typography:** Loaded cleanly with zero-CLS `next/font/google` (`Lexend` + `Outfit` with `tabular-nums`) and Retina-optimized bespoke studio & interior photography (`< 150 KB` per image).

## Local Development (Bun)

```bash
bun install
bun run dev
```

## Production Verification (Bun)

```bash
bun x tsc --noEmit
bun run lint
bun run build
bun run start -- -p 3104
```
