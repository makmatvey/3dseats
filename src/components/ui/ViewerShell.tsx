"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MatchSelect } from "./MatchSelect";
import { SeatPanel } from "./SeatPanel";

const ArenaCanvas = dynamic(
  () =>
    import("@/components/scene/ArenaCanvas").then((mod) => mod.ArenaCanvas),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-full w-full items-center justify-center bg-[#071428] text-sm text-white/50">
        …
      </div>
    ),
  },
);

export function ViewerShell() {
  const t = useTranslations();

  return (
    <div className="flex min-h-dvh flex-col lg:flex-row">
      <aside className="z-10 flex w-full flex-col gap-5 border-b border-white/10 bg-[#071428]/95 px-5 py-5 backdrop-blur-sm lg:w-[320px] lg:border-b-0 lg:border-r">
        <header className="space-y-1">
          <p className="font-display text-3xl tracking-wide text-white">
            {t("brand.name")}
          </p>
          <p className="text-sm text-white/55">{t("brand.product")}</p>
        </header>

        <LocaleSwitcher />
        <MatchSelect />
        <SeatPanel />

        <div className="mt-auto space-y-2 pt-4 text-[11px] leading-relaxed text-white/45">
          <p>{t("shell.estimateBanner")}</p>
          <p>{t("shell.mockBanner")}</p>
        </div>
      </aside>

      <main className="relative min-h-[58dvh] flex-1 lg:min-h-dvh">
        <ArenaCanvas />
      </main>
    </div>
  );
}
