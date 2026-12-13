"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { X, Check } from "lucide-react";
import { SITE } from "@/data/site";

const STORAGE_KEY = "noren:promo-popup-dismissed:v1";
const HIDDEN_PATHS = ["/checkout", "/cart", "/orders"];

export function PromoPopup() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (HIDDEN_PATHS.some((p) => pathname.startsWith(p))) return;
    try {
      const dismissedAt = localStorage.getItem(STORAGE_KEY);
      if (dismissedAt && Date.now() - Number(dismissedAt) < 1000 * 60 * 60 * 24 * 7) {
        return;
      }
    } catch {}

    const timer = window.setTimeout(() => {
      setOpen(true);
    }, 9000);

    return () => window.clearTimeout(timer);
  }, [pathname]);

  const dismiss = () => {
    setOpen(false);
    try {
      localStorage.setItem(STORAGE_KEY, String(Date.now()));
    } catch {}
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(SITE.promoCode);
    } catch {}
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2400);
  };

  if (!open) return null;

  return (
    <div
      className="modal-scrim-in fixed inset-0 z-50 flex items-center justify-center p-4 modal-scrim"
      role="dialog"
      aria-modal="true"
      aria-label="10% off your first piece"
      onClick={dismiss}
    >
      <div
        className="promo-rise-in relative grid w-full max-w-[740px] grid-cols-1 overflow-hidden rounded-[20px] bg-white shadow-2xl sm:grid-cols-[0.88fr_1.12fr]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={dismiss}
          aria-label="Close promotion"
          className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)] transition-colors hover:bg-[var(--surface-warm)]"
        >
          <X className="h-4 w-4" strokeWidth={1.75} />
        </button>

        <div className="hidden h-full min-h-[340px] bg-[var(--surface)] sm:block">
          <img
            src="/images/promo-nook.jpg"
            alt="Sunlit reading corner with bouclé armchair and brass lamp"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-7 py-9 sm:px-9 sm:py-10">
          <p className="text-[13px] text-[var(--muted)]">Welcome to {SITE.brand}</p>
          <h3 className="mt-2 font-display text-[28px] font-normal leading-[1.15] tracking-[-0.02em] text-[var(--ink)] sm:text-[30px]">
            10% off your first piece
          </h3>
          <p className="mt-3 text-[14px] leading-[1.55] text-[var(--muted)]">
            Join our studio dispatch for 10% off your first order, plus early access to new solid-wood runs and showroom sample sales.
          </p>

          <div className="mt-6 flex items-center justify-between rounded-[14px] bg-[var(--surface)] py-2 pl-4 pr-2">
            <span className="font-display text-[15px] font-medium tracking-[0.1em] text-[var(--ink)]">
              {SITE.promoCode}
            </span>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full bg-white px-3.5 text-[12px] font-medium text-[var(--ink)] shadow-xs transition-colors hover:bg-[var(--surface-warm)]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[var(--accent-green)]" />
                  <span>Copied</span>
                </>
              ) : (
                <span>Tap to copy</span>
              )}
            </button>
          </div>

          <Link
            href="/shop"
            onClick={dismiss}
            className="noren-btn noren-btn-primary mt-4 h-12 w-full"
          >
            Shop new arrivals
          </Link>
        </div>
      </div>
    </div>
  );
}
