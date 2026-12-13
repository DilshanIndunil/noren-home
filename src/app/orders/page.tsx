"use client";

import React from "react";
import Link from "next/link";
import { Package } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatPrice } from "@/data/catalog";

export default function OrdersPage() {
  const { orders } = useStore();

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      <div className="border-b border-[var(--ink-10)] pb-8">
        <p className="text-[13.5px] text-[var(--muted)]">Account</p>
        <h1 className="mt-2 font-display text-[38px] font-normal tracking-[-0.025em] text-[var(--ink)] md:text-[48px]">
          Your orders
        </h1>
      </div>

      {orders.length === 0 ? (
        <div className="mt-12 flex flex-col items-center justify-center rounded-[20px] bg-[var(--surface)] px-6 py-20 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white text-[var(--muted)]">
            <Package className="h-6 w-6" strokeWidth={1.5} />
          </div>
          <h2 className="mt-5 font-display text-[24px] font-normal text-[var(--ink)]">
            No orders placed yet
          </h2>
          <p className="mt-2 max-w-[360px] text-[14.5px] text-[var(--muted)]">
            Orders completed in this browser appear here with delivery status and itemized receipts.
          </p>
          <Link href="/shop" className="noren-btn noren-btn-primary mt-6">
            Start shopping
          </Link>
        </div>
      ) : (
        <div className="mt-10 space-y-6">
          {orders.map((order) => (
            <article
              key={order.id}
              className="rounded-[20px] border border-[var(--ink-10)] bg-white p-6 md:p-8"
            >
              <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--ink-10)] pb-5">
                <div>
                  <p className="text-[13px] text-[var(--muted)]">Order {order.id}</p>
                  <p className="mt-0.5 font-display text-[20px] text-[var(--ink)]">{order.date}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="rounded-full bg-[var(--surface)] px-3.5 py-1.5 text-[12.5px] font-medium text-[var(--accent-green)]">
                    {order.status}
                  </span>
                  <span className="font-display text-[20px] text-[var(--ink)] tnum">
                    {formatPrice(order.total)}
                  </span>
                </div>
              </div>

              <ul className="mt-5 divide-y divide-[var(--ink-10)]">
                {order.items.map((item) => (
                  <li key={item.key} className="flex items-center gap-4 py-3.5">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-16 w-16 rounded-[10px] bg-[var(--surface)] object-cover"
                    />
                    <div className="flex-1">
                      <p className="text-[15px] font-medium text-[var(--ink)]">{item.name}</p>
                      <p className="text-[13px] text-[var(--muted)]">
                        {item.finish} · {item.option} × {item.quantity}
                      </p>
                    </div>
                    <span className="text-[14.5px] font-medium text-[var(--ink)] tnum">
                      {formatPrice(item.price * item.quantity)}
                    </span>
                  </li>
                ))}
              </ul>

              <p className="mt-4 text-[13px] text-[var(--muted)]">
                Delivering to {order.customer.name}, {order.customer.address}, {order.customer.city}{" "}
                {order.customer.postcode}
              </p>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
