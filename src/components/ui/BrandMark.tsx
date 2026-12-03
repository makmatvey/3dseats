"use client";

import { useTranslations } from "next-intl";

/**
 * Geometric club mark for demo UI — not an official HC Dinamo logo.
 */
export function BrandMark({ className = "" }: { className?: string }) {
  const t = useTranslations("brand");

  return (
    <div
      className={`relative flex h-11 w-11 shrink-0 items-center justify-center ${className}`}
      aria-hidden
      title={t("markHint")}
    >
      <span className="absolute inset-0 rotate-45 border border-white/25 bg-[var(--dinamo-blue)]/35" />
      <span className="absolute inset-[5px] rotate-45 border border-[var(--accent-red)]/80 bg-[var(--dinamo-deep)]" />
      <span className="relative font-display text-sm tracking-[0.08em] text-white">
        DM
      </span>
    </div>
  );
}
