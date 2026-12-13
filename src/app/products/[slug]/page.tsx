import React from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PRODUCTS, getProductBySlug } from "@/data/catalog";
import { ProductDetailClient } from "@/components/ProductDetailClient";

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) return { title: "Piece Not Found" };
  return {
    title: product.name,
    description: product.summary,
    openGraph: {
      title: `${product.name} — NOREN HOME`,
      description: product.summary,
      images: [product.image],
    },
  };
}

export default async function ProductPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const product = getProductBySlug(slug);
  if (!product) notFound();

  const sameCat = PRODUCTS.filter((p) => p.slug !== product.slug && p.category === product.category);
  const others = PRODUCTS.filter((p) => p.slug !== product.slug && p.category !== product.category);
  const related = [...sameCat, ...others].slice(0, 4);

  return <ProductDetailClient product={product} related={related} />;
}
