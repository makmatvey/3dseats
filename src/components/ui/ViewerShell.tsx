"use client";

import dynamic from "next/dynamic";
import { useId, useState } from "react";
import { useTranslations } from "next-intl";
import { SelectionSummary } from "@/components/booking/SelectionSummary";
import { ArenaCanvasLoading } from "./ArenaCanvasLoading";
import { BrandMark } from "./BrandMark";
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
  const panelId = useId();
  /** Mobile starts collapsed so the 3D arena reads as the hero. */
  const [panelOpen, setPanelOpen] = useState(false);

  return (
    <div
      className={[
        "flex flex-col lg:flex-row",
        embed ? "h-dvh min-h-0 overflow-hidden" : "min-h-dvh",
      ].join(" ")}
      data-embed={embed ? "true" : "false"}
    >
      <a href="#arena-canvas" className="skip-link sr-only">
        {t("shell.skipToArena")}
      </a>

      <aside
        className={[
          "z-20 flex w-full flex-col border-b border-white/10 bg-[var(--panel)]/95 backdrop-blur-md lg:w-[360px] lg:border-b-0 lg:border-r lg:border-white/10",
          panelOpen ? "max-h-[46dvh] lg:max-h-none" : "max-h-[4.75rem] lg:max-h-none",
          "transition-[max-height] duration-300 ease-out motion-safe:transition-[max-height]",
          embed ? "lg:max-h-full" : "",
        ].join(" ")}
        aria-label={t("shell.panelLabel")}
      >
        <div className="h-0.5 w-full bg-gradient-to-r from-[var(--dinamo-blue)] via-white/80 to-[var(--accent-red)] dinamo-stripe" />

        <div className="flex items-start justify-between gap-3 px-5 pt-4">
          <header className="dinamo-fade-up flex min-w-0 items-center gap-3">
            <BrandMark />
            <div className="min-w-0 space-y-0.5">
              <p
                className={[
                  "font-display tracking-[0.04em] text-white",
                  embed ? "text-lg sm:text-xl" : "text-xl sm:text-2xl",
                ].join(" ")}
              >
                {t("brand.name")}
              </p>
              <p className="text-xs uppercase tracking-[0.16em] text-[var(--ice-muted)] sm:text-sm sm:normal-case sm:tracking-normal">
                {t("brand.product")}
              </p>
            </div>
          </header>

          <button
            type="button"
            className="shrink-0 border border-white/15 bg-white/[0.03] px-2.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)] lg:hidden"
            aria-expanded={panelOpen}
            aria-controls={panelId}
            onClick={() => setPanelOpen((open) => !open)}
          >
            {panelOpen ? t("shell.hidePanel") : t("shell.showPanel")}
          </button>
        </div>

        <div
          id={panelId}
          className={[
            "min-h-0 flex-1 flex-col gap-5 overflow-y-auto px-5 pb-5 pt-4",
            panelOpen ? "flex" : "hidden lg:flex",
          ].join(" ")}
        >
          {embed ? null : (
            <div className="dinamo-fade-up dinamo-fade-up-delay-1">
              <LocaleSwitcher />
            </div>
          )}
          <div className="dinamo-fade-up dinamo-fade-up-delay-1">
            <MatchSelect />
          </div>
          <div className="dinamo-fade-up dinamo-fade-up-delay-2">
            <SeatPanel />
          </div>
          <div className="dinamo-fade-up dinamo-fade-up-delay-3">
            <SelectionSummary />
          </div>

          <div className="mt-auto space-y-2 border-t border-white/10 pt-4 text-[11px] leading-relaxed text-white/45">
            <p>{t("shell.estimateBanner")}</p>
            <p>{t("shell.mockBanner")}</p>
          </div>
        </div>
      </aside>

      <main
        id="arena-canvas"
        data-testid="arena-canvas"
        tabIndex={-1}
        className={[
          "relative flex-1 outline-none",
          embed ? "min-h-0" : "min-h-[70dvh] lg:min-h-dvh",
        ].join(" ")}
        aria-label={t("shell.canvasLabel")}
      >
        <ArenaCanvas />
        {embed ? null : (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#040b18]/70 via-[#040b18]/25 to-transparent px-4 py-3 lg:hidden">
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/60">
                {t("shell.canvasHint")}
              </p>
            </div>
            <div className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#040b18]/45 to-transparent px-5 py-4 lg:block">
              <p className="text-[11px] uppercase tracking-[0.16em] text-white/40">
                {t("shell.heroCaption")}
              </p>
            </div>
          </>
        )}
      </main>
    </div>
  );
}
