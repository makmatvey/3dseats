"use client";

import { useTranslations } from "next-intl";

export function ArenaCanvasLoading() {
  const t = useTranslations("shell");

  return (
    <div className="flex h-full min-h-[42dvh] w-full items-center justify-center bg-[#071428] text-sm text-white/50 lg:min-h-dvh">
      {t("canvasLoading")}
    </div>
  );
}
