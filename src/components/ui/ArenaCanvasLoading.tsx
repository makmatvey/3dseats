"use client";

import { useTranslations } from "next-intl";

export function ArenaCanvasLoading() {
  const t = useTranslations("shell");

  return (
    <div className="flex h-full min-h-[70dvh] w-full flex-col items-center justify-center gap-3 bg-[var(--dinamo-deep)] lg:min-h-dvh">
      <div className="h-px w-24 bg-gradient-to-r from-transparent via-[var(--accent-red)] to-transparent dinamo-pulse-soft" />
      <p className="text-sm tracking-wide text-white/55">{t("canvasLoading")}</p>
    </div>
  );
}
