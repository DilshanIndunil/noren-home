import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-[720px] flex-col items-center justify-center px-5 py-28 text-center md:px-10">
      <p className="text-[13.5px] font-medium text-[var(--muted)]">404</p>
      <h1 className="mt-3 font-display text-[42px] font-normal leading-[1.1] tracking-[-0.025em] text-[var(--ink)] md:text-[54px]">
        This room is empty
      </h1>
      <p className="mt-4 max-w-[400px] text-[15px] leading-[1.6] text-[var(--muted)]">
        The piece or page you&rsquo;re looking for may have moved. Browse the collection or head
        back to the home page.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Link href="/" className="noren-btn noren-btn-primary">
          <span>Back home</span>
          <ArrowUpRight className="btn-arrow h-4 w-4" strokeWidth={1.75} />
        </Link>
        <Link href="/shop" className="noren-btn noren-btn-secondary">
          Shop furniture
        </Link>
      </div>
    </div>
  );
}
