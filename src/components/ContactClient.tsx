"use client";

import React, { useState } from "react";
import { Mail, Phone, MapPin, Clock, ArrowRight, Check, Loader2 } from "lucide-react";
import { SITE } from "@/data/site";

export function ContactClient() {
  const [first, setFirst] = useState("");
  const [last, setLast] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState("A product question");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "pending" | "success">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!first.trim() || !email.trim() || !message.trim()) return;
    setStatus("pending");
    window.setTimeout(() => {
      setStatus("success");
    }, 600);
  };

  return (
    <div className="mx-auto max-w-[1280px] px-5 pb-16 pt-10 md:px-10 md:pt-14">
      {/* Split Header */}
      <div className="reveal-up-inner flex flex-col justify-between gap-6 border-b border-[var(--ink-10)] pb-10 lg:flex-row lg:items-end">
        <div>
          <p className="text-[13.5px] text-[var(--muted)]">Contact</p>
          <h1 className="mt-2 font-display text-[40px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[52px]">
            We&rsquo;d love to hear from you
          </h1>
        </div>
        <p className="max-w-[420px] text-[15px] leading-[1.55] text-[var(--muted)]">
          A real person reads every message, usually within one business day. For orders, include
          your order number and we&rsquo;ll find it faster.
        </p>
      </div>

      {/* 2-Col Form & Studio Details */}
      <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-16">
        {/* Left Form */}
        <div className="reveal-up-inner">
          <h2 className="font-display text-[26px] font-normal tracking-[-0.02em] text-[var(--ink)]">
            Send us a message
          </h2>

          {status === "success" ? (
            <div className="mt-6 rounded-[20px] bg-[var(--surface)] p-8">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[var(--accent-green)] text-white">
                <Check className="h-5 w-5" />
              </span>
              <h3 className="mt-4 font-display text-[24px] font-normal text-[var(--ink)]">
                Message received
              </h3>
              <p className="mt-2 text-[15px] leading-[1.6] text-[var(--muted)]">
                Thanks, {first}. Our Minneapolis studio team will reply to{" "}
                <strong className="font-medium text-[var(--ink)]">{email}</strong> within one
                business day.
              </p>
              <button
                type="button"
                onClick={() => {
                  setFirst("");
                  setLast("");
                  setEmail("");
                  setMessage("");
                  setStatus("idle");
                }}
                className="noren-btn noren-btn-secondary mt-6 bg-white"
              >
                Send another note
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="mt-6 space-y-5">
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
                    className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-1 focus:ring-[var(--ink-40)]"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                    Last name
                  </label>
                  <input
                    type="text"
                    value={last}
                    onChange={(e) => setLast(e.target.value)}
                    placeholder="Lindholm"
                    className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-1 focus:ring-[var(--ink-40)]"
                  />
                </div>
              </div>

              <div>
                <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                  Email
                </label>
                <input
                  required
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@example.com"
                  className="h-12 w-full rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-1 focus:ring-[var(--ink-40)]"
                />
              </div>

              <div>
                <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                  What can we help with?
                </label>
                <select
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="h-12 w-full cursor-pointer rounded-[12px] bg-[var(--surface)] px-4 text-[14.5px] text-[var(--ink)] outline-none focus:ring-1 focus:ring-[var(--ink-40)]"
                >
                  <option>A product question</option>
                  <option>Request complimentary wood &amp; fabric swatches</option>
                  <option>Existing order or white-glove delivery</option>
                  <option>Trade &amp; interior architecture inquiry</option>
                  <option>Showroom appointment</option>
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-[13.5px] font-medium text-[var(--ink)]">
                  Message
                </label>
                <textarea
                  required
                  rows={5}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us what you need — a product, a room, a delivery date..."
                  className="w-full resize-none rounded-[14px] bg-[var(--surface)] p-4 text-[14.5px] text-[var(--ink)] outline-none placeholder:text-[var(--muted)] focus:ring-1 focus:ring-[var(--ink-40)]"
                />
              </div>

              <button
                type="submit"
                disabled={status === "pending"}
                className="noren-btn noren-btn-primary submit-nudge-btn h-12 px-7"
              >
                {status === "pending" ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    <span>Sending...</span>
                  </>
                ) : (
                  <>
                    <span>Send message</span>
                    <ArrowRight className="submit-arrow h-4 w-4" strokeWidth={1.75} />
                  </>
                )}
              </button>
            </form>
          )}
        </div>

        {/* Right Showroom Photo + Contact Rows */}
        <div className="reveal-up-inner flex flex-col gap-6">
          <div className="overflow-hidden rounded-[18px] bg-[var(--surface)]">
            <img
              src="/images/atelier-living.jpg"
              alt="NOREN HOME Minneapolis showroom interior"
              className="h-[240px] w-full object-cover sm:h-[270px]"
            />
          </div>

          <div className="divide-y divide-[var(--ink-10)]">
            <div className="flex items-center gap-4 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]">
                <Mail className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[12.5px] text-[var(--muted)]">Email</p>
                <a
                  href={`mailto:${SITE.email}`}
                  className="text-[15px] font-medium text-[var(--ink)] underline underline-offset-4 hover:text-[var(--muted)]"
                >
                  {SITE.email}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]">
                <Phone className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[12.5px] text-[var(--muted)]">Customer care · {SITE.hours}</p>
                <a
                  href="tel:+16125550184"
                  className="text-[15px] font-medium text-[var(--ink)] underline underline-offset-4 hover:text-[var(--muted)]"
                >
                  {SITE.phone}
                </a>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]">
                <MapPin className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[12.5px] text-[var(--muted)]">Showroom &amp; studio</p>
                <p className="text-[15px] font-medium text-[var(--ink)]">{SITE.showroomAddress}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 py-4">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--surface)] text-[var(--ink)]">
                <Clock className="h-[18px] w-[18px]" strokeWidth={1.6} />
              </span>
              <div>
                <p className="text-[12.5px] text-[var(--muted)]">Showroom hours</p>
                <p className="text-[15px] font-medium text-[var(--ink)]">{SITE.showroomHours}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
