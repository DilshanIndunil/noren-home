"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/data/catalog";
import { SITE } from "@/data/site";

export default function CartPage() {
  const {
    items,
    updateQty,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingCost,
    total,
    promoCode,
    applyPromo,
    removePromo,
  } = useStore();

  const [code, setCode] = useState("");
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);

  const handlePromo = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(code);
    setMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCode("");
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="border-b border-[var(--ink-10)] pb-8">
        <p className="text-[13.5px] text-[var(--muted)]">Bag</p>
        <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
          Your bag
        </h1>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-[20px] bg-[var(--surface)] px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--muted)]">
            <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h2 className="mt-5 font-display text-[24px] font-normal text-[var(--ink)]">
            Your bag is empty.
          </h2>
          <p className="mt-2 max-w-[340px] text-[14.5px] text-[var(--muted)]">
            Explore solid oak tables, deep linen sofas, and architectural lighting made to last.
          </p>
          <Link href="/shop" className="noren-btn noren-btn-primary mt-6">
            Shop all furniture
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.35fr_0.65fr] lg:items-start">
          {/* Items List */}
          <ul className="divide-y divide-[var(--ink-10)] border-b border-[var(--ink-10)]">
            {items.map((item) => (
              <li key={item.key} className="flex gap-5 py-6 first:pt-0">
                <Link
                  href={`/products/${item.slug}`}
                  className="h-28 w-28 shrink-0 overflow-hidden rounded-[14px] bg-[var(--surface)] sm:h-32 sm:w-32"
                >
                  <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
                </Link>
                <div className="flex flex-1 flex-col justify-between">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <Link
                        href={`/products/${item.slug}`}
                        className="font-display text-[18px] font-normal text-[var(--ink)] hover:text-[var(--muted)]"
                      >
                        {item.name}
                      </Link>
                      <p className="mt-1 text-[13.5px] text-[var(--muted)]">
                        {item.finish} · {item.option}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => removeFromCart(item.key)}
                      aria-label={`Remove ${item.name}`}
                      className="cursor-pointer p-1 text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                  <div className="mt-4 flex items-center justify-between">
                    <div className="inline-flex items-center rounded-full bg-[var(--surface)] px-1.5 py-1">
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, -1)}
                        aria-label="Decrease quantity"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--surface-warm)]"
                      >
                        <Minus className="h-3.5 w-3.5" />
                      </button>
                      <span className="min-w-[28px] text-center text-[13.5px] font-medium tnum">
                        {item.quantity}
                      </span>
                      <button
                        type="button"
                        onClick={() => updateQty(item.key, 1)}
                        aria-label="Increase quantity"
                        className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full hover:bg-[var(--surface-warm)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                    </div>
                    <span className="text-[16px] font-medium text-[var(--ink)] tnum">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          {/* Sticky Summary */}
          <aside className="rounded-[20px] bg-[var(--surface)] p-6 sm:p-7 lg:sticky lg:top-[96px]">
            <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
              Order summary
            </h2>

            {/* Promo */}
            <div className="mt-5">
              {promoCode ? (
                <div className="flex items-center justify-between rounded-[12px] bg-white px-4 py-3 text-[13px]">
                  <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-green)]">
                    <Tag className="h-3.5 w-3.5" />
                    {promoCode} (10% off)
                  </span>
                  <button
                    type="button"
                    onClick={removePromo}
                    className="cursor-pointer text-[12px] text-[var(--muted)] underline"
                  >
                    Remove
                  </button>
                </div>
              ) : (
                <form onSubmit={handlePromo}>
                  <div className="flex gap-2">
                    <input
                      type="text"
                      value={code}
                      onChange={(e) => setCode(e.target.value)}
                      placeholder={`Promo code (${SITE.promoCode})`}
                      className="h-10 flex-1 rounded-full bg-white px-4 text-[13px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)]"
                    />
                    <button
                      type="submit"
                      className="h-10 cursor-pointer rounded-full bg-[var(--ink)] px-4 text-[13px] font-medium text-white hover:bg-[var(--espresso)]"
                    >
                      Apply
                    </button>
                  </div>
                  {msg && (
                    <p
                      className={`mt-1.5 text-[12px] ${
                        msg.ok ? "text-[var(--accent-green)]" : "text-[var(--accent-error)]"
                      }`}
                    >
                      {msg.text}
                    </p>
                  )}
                </form>
              )}
            </div>

            <dl className="mt-6 space-y-2.5 text-[14.5px]">
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Subtotal</dt>
                <dd className="tnum text-[var(--ink)]">{formatPrice(subtotal)}</dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[var(--accent-green)]">
                  <dt>Discount</dt>
                  <dd className="tnum">−{formatPrice(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Delivery</dt>
                <dd className="tnum text-[var(--ink)]">
                  {shippingCost === 0 ? "Free white-glove" : formatPrice(shippingCost)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[var(--ink-10)] pt-3 text-[17px] font-medium text-[var(--ink)]">
                <dt>Total</dt>
                <dd className="tnum">{formatPrice(total)}</dd>
              </div>
            </dl>

            <Link
              href="/checkout"
              className="noren-btn noren-btn-primary submit-nudge-btn mt-6 h-12 w-full"
            >
              <span>Proceed to checkout</span>
              <ArrowRight className="submit-arrow h-4 w-4" />
            </Link>
          </aside>
        </div>
      )}
    </div>
  );
}
