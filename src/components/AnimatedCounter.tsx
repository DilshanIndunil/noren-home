"use client";

import React, { useEffect, useRef, useState } from "react";

interface AnimatedCounterProps {
  to: number;
  suffix?: string;
  formatThousands?: boolean;
  durationMs?: number;
}

export function AnimatedCounter({
  to,
  suffix = "",
  formatThousands = true,
  durationMs = 1700,
}: AnimatedCounterProps) {
  const ref = useRef<HTMLSpanElement>(null);
  const [val, setVal] = useState(0);
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;

    if (prefersReduced) {
      setVal(to);
      return;
    }

    const startAnim = () => {
      if (startedRef.current) return;
      startedRef.current = true;
      const start = performance.now();

      const tick = (now: number) => {
        const t = Math.min(1, (now - start) / durationMs);
        // Smooth easeOutQuart curve
        const eased = 1 - Math.pow(1 - t, 4);
        setVal(Math.round(eased * to));
        if (t < 1) requestAnimationFrame(tick);
        else setVal(to);
      };

      requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnim();
          obs.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, [to, durationMs]);

  return (
    <span ref={ref} className="tnum">
      {formatThousands ? val.toLocaleString("en-US") : val}
      {suffix}
    </span>
  );
}
