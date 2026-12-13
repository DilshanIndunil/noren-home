"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { SmoothScroll } from "@/components/SmoothScroll";

/**
 * Verbatim BeetlePro scroll-reveal engine with per-element IntersectionObserver thresholds:
 *   - Section Heads, About Copy, Brand Banner, Hotspots: threshold 0.30
 *   - About Image, Brand Left/Right, Features, Shop Look Room: threshold 0.20
 *   - Carousels, Tracks, Category/Testimonial/Journal grids: threshold 0.15
 *   - Bestseller Product Grid: threshold 0.10
 * Never reveals offscreen elements prematurely at vh*0.98 — users watch every
 * section rise/scale gracefully in real time as they scroll.
 */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  useEffect(() => {
    const html = document.documentElement;
    html.classList.add("noren-js");

    const selectors =
      ".reveal-up, .reveal-up-inner, .reveal-scale-down, .reveal-scale-up, .reveal-hotspot";
    const tracked = new Set<HTMLElement>();
    const observers = new Map<number, IntersectionObserver>();

    const getObserver = (threshold: number) => {
      let obs = observers.get(threshold);
      if (!obs) {
        obs = new IntersectionObserver(
          (entries) => {
            for (const entry of entries) {
              if (entry.isIntersecting) {
                entry.target.classList.add("is-visible");
                obs!.unobserve(entry.target);
              }
            }
          },
          { threshold, rootMargin: "0px 0px -24px 0px" }
        );
        observers.set(threshold, obs);
      }
      return obs;
    };

    const getThreshold = (el: HTMLElement): number => {
      const attr = el.getAttribute("data-threshold");
      if (attr) {
        const parsed = parseFloat(attr);
        if (!Number.isNaN(parsed)) return parsed;
      }
      if (el.classList.contains("reveal-hotspot")) return 0.25;
      if (el.classList.contains("reveal-scale-down") || el.classList.contains("reveal-scale-up")) {
        return 0.2;
      }
      return 0.2;
    };

    const isAlreadyClearlyInView = (el: HTMLElement, threshold: number) => {
      const rect = el.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      if (rect.height <= 0) return false;
      // Already scrolled completely past top of viewport -> reveal immediately
      if (rect.bottom < 0) return true;
      const visiblePx = Math.min(rect.bottom, vh - 24) - Math.max(rect.top, 0);
      const visibleRatio = visiblePx / Math.max(1, Math.min(rect.height, vh));
      return visibleRatio >= threshold;
    };

    const scan = () => {
      const nodes = document.querySelectorAll<HTMLElement>(selectors);
      nodes.forEach((el) => {
        const threshold = getThreshold(el);
        if (!tracked.has(el)) {
          tracked.add(el);
          if (isAlreadyClearlyInView(el, threshold)) {
            el.classList.add("is-visible");
          } else {
            getObserver(threshold).observe(el);
          }
        } else if (!el.classList.contains("is-visible")) {
          if (isAlreadyClearlyInView(el, threshold)) {
            el.classList.add("is-visible");
            observers.get(threshold)?.unobserve(el);
          }
        }
      });
    };

    scan();

    const mo = new MutationObserver(() => scan());
    mo.observe(document.body, { childList: true, subtree: true });

    window.addEventListener("scroll", scan, { passive: true });
    window.addEventListener("resize", scan, { passive: true });

    return () => {
      mo.disconnect();
      window.removeEventListener("scroll", scan);
      window.removeEventListener("resize", scan);
      observers.forEach((obs) => obs.disconnect());
      observers.clear();
    };
  }, [pathname]);

  return (
    <>
      <SmoothScroll />
      <div key={pathname} className="page-arrival">
        {children}
      </div>
    </>
  );
}
