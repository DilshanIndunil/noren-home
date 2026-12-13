"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, Loader2 } from "lucide-react";
import { SITE } from "@/data/site";

export function Footer() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success" | "error">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes("@")) {
      setStatus("error");
      return;
    }
    setStatus("pending");
    window.setTimeout(() => {
      setStatus("success");
      setEmail("");
    }, 550);
  };

  return (
    <footer className="w-full px-2 pb-2 pt-8 md:px-3 md:pb-3 md:pt-12">
      <div className="mx-auto max-w-[1416px] rounded-[24px] bg-[var(--espresso-footer)] px-6 pb-8 pt-12 text-white md:px-14 md:pb-10 md:pt-14">
        {/* Top Row */}
        <div className="flex flex-col justify-between gap-12 lg:flex-row lg:gap-16">
          {/* Left Brand + Socials + Newsletter */}
          <div className="max-w-[440px]">
            <Link
              href="/"
              className="font-display inline-block text-[26px] font-medium tracking-[-0.02em] text-white"
            >
              {SITE.brand}
            </Link>
            <p className="mt-3 max-w-[300px] text-[14px] leading-[1.55] text-[var(--white-66)]">
              {SITE.footerTagline}
            </p>

            {/* Social Circles */}
            <div className="mt-6 flex items-center gap-2.5">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="social-pill flex h-[38px] w-[38px] items-center justify-center rounded-full"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
                  <rect x="2" y="2" width="20" height="20" rx="5" />
                  <circle cx="12" cy="12" r="4" />
                  <circle cx="17.5" cy="6.5" r="1" fill="currentColor" stroke="none" />
                </svg>
              </a>
              <a
                href="https://pinterest.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Pinterest"
                className="social-pill flex h-[38px] w-[38px] items-center justify-center rounded-full"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M12.017 2C6.486 2 2 6.486 2 12.017c0 4.242 2.636 7.868 6.357 9.327-.088-.792-.167-2.008.035-2.874.182-.781 1.175-4.978 1.175-4.978s-.3-.6-.3-1.486c0-1.392.807-2.431 1.812-2.431.855 0 1.268.642 1.268 1.411 0 .86-.547 2.145-.83 3.337-.236.998.501 1.812 1.486 1.812 1.784 0 3.156-1.881 3.156-4.596 0-2.403-1.727-4.083-4.192-4.083-2.856 0-4.532 2.142-4.532 4.356 0 .863.332 1.788.747 2.291.082.1.094.187.07.289-.076.317-.246.998-.279 1.138-.044.184-.146.223-.337.134-1.258-.586-2.044-2.423-2.044-3.899 0-3.174 2.306-6.089 6.649-6.089 3.49 0 6.203 2.487 6.203 5.812 0 3.468-2.187 6.26-5.222 6.26-1.02 0-1.979-.53-2.307-1.156l-.627 2.392c-.227.875-.841 1.972-1.252 2.641.943.291 1.943.449 2.982.449 5.531 0 10.017-4.486 10.017-10.017C22.034 6.486 17.548 2 12.017 2z" />
                </svg>
              </a>
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="TikTok"
                className="social-pill flex h-[38px] w-[38px] items-center justify-center rounded-full"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.298 0 .593.046.875.137V9.4a6.34 6.34 0 0 0-.875-.062A6.33 6.33 0 0 0 3.14 15.67a6.33 6.33 0 0 0 10.86 4.43 6.27 6.27 0 0 0 1.81-4.43V8.76a8.26 8.26 0 0 0 4.78 1.52V6.83c-.34 0-.674-.048-1-.14z" />
                </svg>
              </a>
            </div>

            {/* Newsletter */}
            <div className="mt-9">
              <p className="text-[14px] font-medium text-white">Join the newsletter</p>
              <form
                onSubmit={handleSubmit}
                className="mt-3 flex flex-col gap-2.5 sm:flex-row sm:items-center"
              >
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (status !== "idle") setStatus("idle");
                  }}
                  placeholder="Email address"
                  aria-label="Email address"
                  className="h-12 flex-1 rounded-full border border-transparent bg-[var(--white-10)] px-5 text-[14px] text-white outline-none transition-colors placeholder:text-[var(--white-66)] focus:border-[var(--white-32)]"
                />
                <button
                  type="submit"
                  disabled={status === "pending"}
                  className={`submit-nudge-btn inline-flex h-12 shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 text-[14px] font-medium transition-colors ${
                    status === "success"
                      ? "bg-[var(--accent-green)] text-white"
                      : status === "error"
                        ? "bg-[var(--accent-error)] text-white"
                        : "bg-white text-[var(--ink)] hover:bg-[var(--surface)]"
                  }`}
                >
                  {status === "pending" ? (
                    <>
                      <Loader2 className="h-4 w-4 animate-spin" />
                      <span>Sending</span>
                    </>
                  ) : status === "success" ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>Subscribed</span>
                    </>
                  ) : (
                    <>
                      <span>Subscribe</span>
                      <ArrowRight className="submit-arrow h-4 w-4" strokeWidth={1.7} />
                    </>
                  )}
                </button>
              </form>
              {status === "error" && (
                <p className="mt-2 text-[12px] text-[#f2a69c]">
                  Please enter a valid email address.
                </p>
              )}
              {status === "success" && (
                <p className="mt-2 text-[12px] text-[#8fd1a8]">
                  Welcome aboard — use code {SITE.promoCode} for 10% off your first piece.
                </p>
              )}
            </div>
          </div>

          {/* Right 3 Navigation Columns */}
          <div className="grid grid-cols-2 gap-10 sm:grid-cols-3 lg:gap-16">
            <div>
              <p className="text-[14px] font-medium text-[var(--white-66)]">Shop</p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/shop" className="footer-link">
                    All furniture
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=living" className="footer-link">
                    Living
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=dining" className="footer-link">
                    Dining
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=bedroom" className="footer-link">
                    Bedroom
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=lighting" className="footer-link">
                    Lighting
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=storage" className="footer-link">
                    Storage
                  </Link>
                </li>
                <li>
                  <Link href="/shop?category=decor" className="footer-link">
                    Decor
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[14px] font-medium text-[var(--white-66)]">Company</p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/about" className="footer-link">
                    About {SITE.brand}
                  </Link>
                </li>
                <li>
                  <Link href="/journal" className="footer-link">
                    Journal
                  </Link>
                </li>
                <li>
                  <Link href="/collections" className="footer-link">
                    Collections
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="footer-link">
                    Contact
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <p className="text-[14px] font-medium text-[var(--white-66)]">Help</p>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                <li>
                  <Link href="/shipping-returns" className="footer-link">
                    Delivery &amp; returns
                  </Link>
                </li>
                <li>
                  <Link href="/faq" className="footer-link">
                    FAQ
                  </Link>
                </li>
                <li>
                  <Link href="/orders" className="footer-link">
                    Your orders
                  </Link>
                </li>
                <li>
                  <Link href="/cart" className="footer-link">
                    Bag
                  </Link>
                </li>
                <li>
                  <Link href="/checkout" className="footer-link">
                    Checkout
                  </Link>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Payment Bar */}
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--white-14)] pt-6 sm:flex-row sm:items-center">
          <p className="text-[13px] text-[var(--white-66)]">{SITE.copyright}</p>

          <div className="flex items-center gap-6 text-[13px]">
            <div className="flex items-center gap-3 text-[12px] font-semibold tracking-wider text-[var(--white-66)]">
              <span title="PayPal">P</span>
              <span title="Klarna">K.</span>
              <span title="Stripe">S</span>
            </div>
            <Link href="/privacy" className="footer-link">
              Privacy
            </Link>
            <Link href="/terms" className="footer-link">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
