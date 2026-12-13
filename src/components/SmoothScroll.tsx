"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/**
 * Verbatim BeetlePro Smooth Scroll engine matching shared-lib Lenis config:
 *   duration: 1.0s (intensity: 10 / 10)
 *   easing: t => Math.min(1, 1.001 - Math.pow(2, -10 * t))
 *   Respects prefers-reduced-motion, modal/drawer scroll-lock, and [data-lenis-prevent]
 */
export function SmoothScroll() {
  const pathname = usePathname();

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    // Detect touch-primary devices and keep native momentum scrolling
    if (window.matchMedia?.("(hover: none) and (pointer: coarse)").matches) return;

    let current = window.scrollY;
    let target = window.scrollY;
    let startY = window.scrollY;
    let startTime = 0;
    let animating = false;
    let rafId = 0;
    const DURATION = 1000; // 1.0s exact Lenis duration (intensity: 10)

    const easeOutExpo = (t: number) => (t >= 1 ? 1 : Math.min(1, 1.001 - Math.pow(2, -10 * t)));

    const isPrevented = (node: EventTarget | null): boolean => {
      let el = node as HTMLElement | null;
      while (el && el !== document.documentElement) {
        if (el.hasAttribute?.("data-lenis-prevent")) return true;
        const style = window.getComputedStyle(el);
        const overflowY = style.overflowY;
        if (
          (overflowY === "auto" || overflowY === "scroll") &&
          el.scrollHeight > el.clientHeight + 2
        ) {
          return true;
        }
        el = el.parentElement;
      }
      return false;
    };

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / DURATION);
      const eased = easeOutExpo(progress);
      current = startY + (target - startY) * eased;

      window.scrollTo(0, current);

      if (progress < 1 && Math.abs(target - current) > 0.4) {
        rafId = requestAnimationFrame(tick);
      } else {
        window.scrollTo(0, target);
        current = target;
        animating = false;
      }
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (document.documentElement.style.overflow === "hidden") return;
      if (document.querySelector('[role="dialog"][aria-modal="true"]')) return;
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;
      if (isPrevented(e.target)) return;

      e.preventDefault();

      // Normalize wheel delta across line/page/pixel modes
      let delta = e.deltaY;
      if (e.deltaMode === 1) delta *= 36;
      else if (e.deltaMode === 2) delta *= window.innerHeight;

      const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);

      if (!animating) {
        current = window.scrollY;
        target = current;
      }

      startY = current;
      target = Math.max(0, Math.min(maxScroll, target + delta));
      startTime = performance.now();

      if (!animating) {
        animating = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const onNativeScroll = () => {
      if (!animating) {
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    const onKeyOrPointerStop = () => {
      if (animating) {
        cancelAnimationFrame(rafId);
        animating = false;
        current = window.scrollY;
        target = window.scrollY;
      }
    };

    window.addEventListener("wheel", onWheel, { passive: false });
    window.addEventListener("scroll", onNativeScroll, { passive: true });
    window.addEventListener("mousedown", onKeyOrPointerStop, { passive: true });
    window.addEventListener("keydown", onKeyOrPointerStop, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("wheel", onWheel);
      window.removeEventListener("scroll", onNativeScroll);
      window.removeEventListener("mousedown", onKeyOrPointerStop);
      window.removeEventListener("keydown", onKeyOrPointerStop);
    };
  }, [pathname]);

  return null;
}
