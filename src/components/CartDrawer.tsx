"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { X, Minus, Plus, Trash2, ShoppingBag, ArrowRight, Tag } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/data/catalog";
import { SITE } from "@/data/site";

export function CartDrawer() {
  const {
    items,
    drawerOpen,
    setDrawerOpen,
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

  const [codeInput, setCodeInput] = useState("");
  const [promoMsg, setPromoMsg] = useState<{ ok: boolean; text: string } | null>(null);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    if (drawerOpen) {
      document.addEventListener("keydown", onKey);
    }
    return () => document.removeEventListener("keydown", onKey);
  }, [drawerOpen, setDrawerOpen]);

  if (!drawerOpen) return null;

  const remainingForFree = Math.max(0, SITE.freeDeliveryThreshold - (subtotal - discountAmount));

  const handlePromoSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyPromo(codeInput);
    setPromoMsg({ ok: res.ok, text: res.message });
    if (res.ok) setCodeInput("");
  };

  return (
    <div
      className="modal-scrim-in fixed inset-0 z-50 flex justify-end modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping bag"
      onClick={() => setDrawerOpen(false)}
    >
      <div
        data-lenis-prevent
        className="drawer-slide-in relative flex h-full w-full max-w-[440px] flex-col bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between border-b border-[var(--ink-10)] px-6 py-5">
          <div className="flex items-center gap-2.5">
            <h2 className="font-display text-[20px] font-normal tracking-[-0.02em] text-[var(--ink)]">
              Your bag
            </h2>
            <span className="rounded-full bg-[var(--surface)] px-2.5 py-0.5 text-[12px] font-medium text-[var(--muted)] tnum">
              {items.reduce((s, i) => s + i.quantity, 0)}
            </span>
          </div>
          <button
            type="button"
            onClick={() => setDrawerOpen(false)}
            aria-label="Close bag"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-warm)]"
          >
            <X className="h-4 w-4" strokeWidth={1.75} />
          </button>
        </div>

        {/* Free white-glove threshold bar */}
        {items.length > 0 && (
          <div className="border-b border-[var(--ink-10)] bg-[var(--surface)] px-6 py-3">
            {remainingForFree === 0 ? (
              <p className="text-[13px] font-medium text-[var(--accent-green)]">
                Unlocked: Complimentary white-glove room-of-choice delivery.
              </p>
            ) : (
              <p className="text-[13px] text-[var(--muted)]">
                Add{" "}
                <span className="font-medium text-[var(--ink)] tnum">
                  {formatPrice(remainingForFree)}
                </span>{" "}
                more for free white-glove delivery.
              </p>
            )}
          </div>
        )}

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {items.length === 0 ? (
            <div className="flex h-full flex-col items-center justify-center text-center">
              <div className="mb-4 flex h-14 w-14 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--muted)]">
                <ShoppingBag className="h-6 w-6" strokeWidth={1.5} />
              </div>
              <p className="font-display text-[18px] text-[var(--ink)]">Your bag is empty.</p>
              <p className="mt-2 max-w-[260px] text-[14px] text-[var(--muted)]">
                Explore solid oak tables, deep linen sofas, and warm architectural lighting.
              </p>
              <Link
                href="/shop"
                onClick={() => setDrawerOpen(false)}
                className="noren-btn noren-btn-primary mt-6"
              >
                Shop the collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[var(--ink-10)]">
              {items.map((item) => (
                <li key={item.key} className="flex gap-4 py-4 first:pt-0">
                  <Link
                    href={`/products/${item.slug}`}
                    onClick={() => setDrawerOpen(false)}
                    className="h-[88px] w-[88px] shrink-0 overflow-hidden rounded-[12px] bg-[var(--surface)]"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-full w-full object-cover"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/products/${item.slug}`}
                          onClick={() => setDrawerOpen(false)}
                          className="text-[15px] font-medium leading-snug text-[var(--ink)] hover:text-[var(--muted)]"
                        >
                          {item.name}
                        </Link>
                        <p className="mt-0.5 text-[12px] text-[var(--muted)]">
                          {item.finish} · {item.option}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.key)}
                        aria-label={`Remove ${item.name}`}
                        className="cursor-pointer p-1 text-[var(--muted)] transition-colors hover:text-[var(--ink)]"
                      >
                        <Trash2 className="h-4 w-4" strokeWidth={1.6} />
                      </button>
                    </div>
                    <div className="mt-3 flex items-center justify-between">
                      <div className="inline-flex items-center rounded-full border border-[var(--ink-10)] bg-[var(--surface)]">
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, -1)}
                          aria-label="Decrease quantity"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[var(--ink)] hover:text-[var(--muted)]"
                        >
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="min-w-[22px] text-center text-[13px] font-medium tnum">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.key, 1)}
                          aria-label="Increase quantity"
                          className="flex h-7 w-7 cursor-pointer items-center justify-center text-[var(--ink)] hover:text-[var(--muted)]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                      <span className="text-[14px] font-medium text-[var(--ink)] tnum">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer totals & checkout */}
        {items.length > 0 && (
          <div className="border-t border-[var(--ink-10)] bg-white px-6 py-5">
            {/* Promo code form */}
            {promoCode ? (
              <div className="mb-4 flex items-center justify-between rounded-[12px] bg-[var(--surface)] px-3.5 py-2.5 text-[13px]">
                <span className="inline-flex items-center gap-2 font-medium text-[var(--accent-green)]">
                  <Tag className="h-3.5 w-3.5" />
                  {promoCode} (10% off)
                </span>
                <button
                  type="button"
                  onClick={removePromo}
                  className="cursor-pointer text-[12px] text-[var(--muted)] underline hover:text-[var(--ink)]"
                >
                  Remove
                </button>
              </div>
            ) : (
              <form onSubmit={handlePromoSubmit} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={codeInput}
                    onChange={(e) => setCodeInput(e.target.value)}
                    placeholder={`Promo code (try ${SITE.promoCode})`}
                    className="h-10 flex-1 rounded-full border border-[var(--ink-10)] bg-[var(--surface)] px-4 text-[13px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:border-[var(--ink-40)]"
                  />
                  <button
                    type="submit"
                    className="h-10 cursor-pointer rounded-full border border-[var(--ink-10)] px-4 text-[13px] font-medium text-[var(--ink)] transition-colors hover:bg-[var(--surface)]"
                  >
                    Apply
                  </button>
                </div>
                {promoMsg && (
                  <p
                    className={`mt-1.5 text-[12px] ${
                      promoMsg.ok ? "text-[var(--accent-green)]" : "text-[var(--accent-error)]"
                    }`}
                  >
                    {promoMsg.text}
                  </p>
                )}
              </form>
            )}

            <div className="space-y-1.5 text-[14px]">
              <div className="flex justify-between text-[var(--muted)]">
                <span>Subtotal</span>
                <span className="tnum text-[var(--ink)]">{formatPrice(subtotal)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[var(--accent-green)]">
                  <span>Discount ({promoCode})</span>
                  <span className="tnum">−{formatPrice(discountAmount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <span>Delivery</span>
                <span className="tnum text-[var(--ink)]">
                  {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between border-t border-[var(--ink-10)] pt-2.5 text-[16px] font-medium text-[var(--ink)]">
                <span>Total</span>
                <span className="tnum">{formatPrice(total)}</span>
              </div>
            </div>

            <div className="mt-5 flex flex-col gap-2.5">
              <Link
                href="/checkout"
                onClick={() => setDrawerOpen(false)}
                className="noren-btn noren-btn-primary submit-nudge-btn w-full"
              >
                <span>Checkout</span>
                <ArrowRight className="submit-arrow h-4 w-4" strokeWidth={1.75} />
              </Link>
              <Link
                href="/cart"
                onClick={() => setDrawerOpen(false)}
                className="noren-btn noren-btn-secondary w-full"
              >
                View full bag
              </Link>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
