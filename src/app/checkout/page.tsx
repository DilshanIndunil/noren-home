"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Lock, Check, ArrowRight } from "lucide-react";
import { useStore, SavedOrder } from "@/context/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function CheckoutPage() {
  const { items, subtotal, discountAmount, shippingCost, total, promoCode, placeOrder } =
    useStore();

  const [email, setEmail] = useState("");
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [postcode, setPostcode] = useState("");
  const [confirmedOrder, setConfirmedOrder] = useState<SavedOrder | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const order = placeOrder({
      name: `${first.trim()} ${last.trim()}`.trim() || "Valued Customer",
      email: email.trim(),
      address: address.trim(),
      city: city.trim(),
      postcode: postcode.trim(),
    });
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-[760px] px-5 py-16 md:px-10">
        <div className="rounded-[24px] bg-[var(--surface)] p-8 text-center md:p-12">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[var(--accent-green)] text-white">
            <Check className="h-6 w-6" />
          </span>
          <p className="mt-5 text-[13.5px] text-[var(--muted)]">Order {confirmedOrder.id}</p>
          <h1 className="mt-2 font-display text-[34px] font-normal tracking-[-0.02em] text-[var(--ink)] md:text-[42px]">
            Thank you for your order
          </h1>
          <p className="mx-auto mt-3 max-w-[460px] text-[15px] leading-[1.6] text-[var(--muted)]">
            We&rsquo;ve prepared your delivery record for{" "}
            <strong className="font-medium text-[var(--ink)]">{confirmedOrder.customer.email}</strong>.
            Our workshop team will confirm your white-glove delivery window within one business day.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/orders" className="noren-btn noren-btn-primary">
              View order details
            </Link>
            <Link href="/shop" className="noren-btn noren-btn-secondary bg-white">
              Continue browsing
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="flex items-center justify-between border-b border-[var(--ink-10)] pb-8">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Secure checkout</p>
          <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[46px]">
            Delivery &amp; review
          </h1>
        </div>
        <span className="hidden items-center gap-2 rounded-full bg-[var(--surface)] px-4 py-2 text-[13px] text-[var(--muted)] sm:inline-flex">
          <Lock className="h-3.5 w-3.5 text-[var(--ink)]" />
          Encrypted checkout
        </span>
      </div>

      {items.length === 0 ? (
        <div className="mt-12 rounded-[20px] bg-[var(--surface)] p-12 text-center">
          <p className="font-display text-[22px] text-[var(--ink)]">Your bag is currently empty</p>
          <Link href="/shop" className="noren-btn noren-btn-primary mt-6">
            Shop all furniture
          </Link>
        </div>
      ) : (
        <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-[1.2fr_0.8fr] lg:items-start">
          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="rounded-[20px] border border-[var(--ink-10)] p-6 md:p-8">
              <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">
                Contact &amp; delivery address
              </h2>
              <div className="mt-5 space-y-4">
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                    Email address
                  </label>
                  <input
                    required
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                      First name
                    </label>
                    <input
                      required
                      type="text"
                      value={first}
                      onChange={(e) => setFirst(e.target.value)}
                      placeholder="Claire"
                      className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                      Last name
                    </label>
                    <input
                      required
                      type="text"
                      value={last}
                      onChange={(e) => setLast(e.target.value)}
                      placeholder="Lindholm"
                      className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                    />
                  </div>
                </div>
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                    Street address
                  </label>
                  <input
                    required
                    type="text"
                    value={address}
                    onChange={(e) => setAddress(e.target.value)}
                    placeholder="418 N 3rd Street, Apt 4B"
                    className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                  />
                </div>
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                      City &amp; state
                    </label>
                    <input
                      required
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      placeholder="Minneapolis, MN"
                      className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                    />
                  </div>
                  <div>
                    <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                      Postal code
                    </label>
                    <input
                      required
                      type="text"
                      value={postcode}
                      onChange={(e) => setPostcode(e.target.value)}
                      placeholder="55401"
                      className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                    />
                  </div>
                </div>
              </div>
            </div>

            <button
              type="submit"
              className="noren-btn noren-btn-primary submit-nudge-btn h-13 w-full text-[15px]"
            >
              <span>Complete order — {formatPrice(total)}</span>
              <ArrowRight className="submit-arrow h-4 w-4" />
            </button>
          </form>

          <aside className="rounded-[20px] bg-[var(--surface)] p-6 sm:p-7 lg:sticky lg:top-[96px]">
            <h2 className="font-display text-[22px] font-normal text-[var(--ink)]">Your pieces</h2>
            <ul className="mt-5 divide-y divide-[var(--ink-10)]">
              {items.map((item) => (
                <li key={item.key} className="flex items-center gap-3.5 py-3.5">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="h-14 w-14 rounded-[10px] bg-white object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-[14px] font-medium text-[var(--ink)]">
                      {item.name}
                    </p>
                    <p className="text-[12px] text-[var(--muted)]">
                      {item.finish} · {item.option} × {item.quantity}
                    </p>
                  </div>
                  <span className="text-[14px] font-medium text-[var(--ink)] tnum">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </li>
              ))}
            </ul>
            <dl className="mt-5 space-y-2 border-t border-[var(--ink-10)] pt-4 text-[14px]">
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Subtotal</dt>
                <dd className="tnum text-[var(--ink)]">{formatPrice(subtotal)}</dd>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[var(--accent-green)]">
                  <dt>Promo ({promoCode})</dt>
                  <dd className="tnum">−{formatPrice(discountAmount)}</dd>
                </div>
              )}
              <div className="flex justify-between text-[var(--muted)]">
                <dt>Delivery</dt>
                <dd className="tnum text-[var(--ink)]">
                  {shippingCost === 0 ? "Free" : formatPrice(shippingCost)}
                </dd>
              </div>
              <div className="flex justify-between border-t border-[var(--ink-10)] pt-3 text-[17px] font-medium text-[var(--ink)]">
                <dt>Total</dt>
                <dd className="tnum">{formatPrice(total)}</dd>
              </div>
            </dl>
          </aside>
        </div>
      )}
    </div>
  );
}
