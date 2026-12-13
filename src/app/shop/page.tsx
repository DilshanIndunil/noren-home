import React, { Suspense } from "react";
import type { Metadata } from "next";
import { ShopClient } from "@/components/ShopClient";

export const metadata: Metadata = {
  title: "Shop All Furniture",
  description:
    "Browse the full NOREN HOME catalog of solid wood sofas, dining tables, upholstered beds, architectural lighting, storage, and handcrafted decor.",
};

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1280px] px-5 py-16 md:px-10">
          <div className="h-12 w-64 rounded-lg bg-[var(--surface)]" />
        </div>
      }
    >
      <ShopClient />
    </Suspense>
  );
}
