"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { useTranslations } from "next-intl";
import { SelectionSummary } from "@/components/booking/SelectionSummary";
import { ArenaCanvasLoading } from "./ArenaCanvasLoading";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MatchSelect } from "./MatchSelect";
import { SeatPanel } from "./SeatPanel";

const ArenaCanvas = dynamic(
  () =>
    import("@/components/scene/ArenaCanvas").then((mod) => mod.ArenaCanvas),
  {
    ssr: false,
    loading: () => <ArenaCanvasLoading />,
  },
);

type ViewerShellProps = {
  /** iframe / club-site mode: drop standalone chrome (locale switcher, mobile hint). */
  embed?: boolean;
};

export function ViewerShell({ embed = false }: ViewerShellProps) {
  const t = useTranslations();
  const [panelOpen, setPanelOpen] = useState(true);

  return (
    <div
      className={[
        "flex flex-col lg:flex-row",
        embed ? "h-dvh min-h-0 overflow-hidden" : "min-h-dvh",
      ].join(" ")}
      data-embed={embed ? "true" : "false"}
    >
      <aside
        className={[
          "z-10 flex w-full flex-col border-b border-white/10 bg-[#071428]/95 backdrop-blur-sm lg:w-[340px] lg:border-b-0 lg:border-r",
          panelOpen ? "max-h-[48dvh] lg:max-h-none" : "max-h-14",
          embed ? "lg:max-h-full" : "",
        ].join(" ")}
      >
        <div className="flex items-start justify-between gap-3 px-5 pt-5">
          <header className="min-w-0 space-y-1">
            <p
              className={[
                "font-display tracking-wide text-white",
                embed ? "text-xl sm:text-2xl" : "text-2xl sm:text-3xl",
              ].join(" ")}
            >
              {t("brand.name")}
            </p>
            <p className="text-sm text-white/55">{t("brand.product")}</p>
          </header>

          <button
            type="button"
            className="shrink-0 border border-white/15 px-2.5 py-1 text-[11px] uppercase tracking-[0.12em] text-white/70 transition hover:border-white/35 hover:text-white lg:hidden"
            aria-expanded={panelOpen}
            onClick={() => setPanelOpen((open) => !open)}
          >
            {panelOpen ? t("shell.hidePanel") : t("shell.showPanel")}
          </button>
        </div>

        <div
          className={[
            "flex min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-4",
            panelOpen ? "flex" : "hidden lg:flex",
          ].join(" ")}
        >
          {embed ? null : <LocaleSwitcher />}
          <MatchSelect />
          <SeatPanel />
          <SelectionSummary />

          <div className="mt-auto space-y-2 pt-2 text-[11px] leading-relaxed text-white/45">
            <p>{t("shell.estimateBanner")}</p>
            <p>{t("shell.mockBanner")}</p>
          </div>
        </div>
      </aside>

      <main
        className={[
          "relative flex-1",
          embed ? "min-h-0" : "min-h-[52dvh] lg:min-h-dvh",
        ].join(" ")}
      >
        <ArenaCanvas />
        {embed ? null : (
          <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#040b18]/55 to-transparent px-4 py-3 lg:hidden">
            <p className="text-[11px] uppercase tracking-[0.14em] text-white/55">
              {t("shell.canvasHint")}
            </p>
          </div>
        )}
      </main>
    </div>
  );
}
