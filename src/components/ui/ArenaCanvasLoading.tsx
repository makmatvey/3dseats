"use client";

import { useTranslations } from "next-intl";

export function ArenaCanvasLoading() {
  const t = useTranslations("shell");

  return (
    <div className="relative flex h-full min-h-[58dvh] w-full flex-col items-center justify-center gap-3 overflow-hidden bg-[var(--dinamo-deep)] sm:min-h-[62dvh] lg:min-h-dvh">
      <div
        className="pointer-events-none absolute inset-0 dinamo-ice-sheen opacity-30"
        aria-hidden
      />
      <div className="relative h-px w-28 bg-gradient-to-r from-transparent via-[var(--accent-red)] to-transparent dinamo-pulse-soft" />
      <p className="relative px-4 text-center text-sm tracking-wide text-white/55">
        {t("canvasLoading")}
      </p>
    </div>
  );
}
