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
        embed
          ? "h-dvh min-h-0 overflow-hidden"
          : "min-h-dvh supports-[height:100dvh]:min-h-dvh",
      ].join(" ")}
      data-embed={embed ? "true" : "false"}
      data-panel-open={panelOpen ? "true" : "false"}
    >
      <a href="#arena-canvas" className="skip-link sr-only">
        {t("shell.skipToArena")}
      </a>

      {/* Canvas first on mobile so the arena stays the hero; aside docks below. */}
      <main
        id="arena-canvas"
        data-testid="arena-canvas"
        tabIndex={-1}
        className={[
          "relative order-1 min-h-0 flex-1 outline-none lg:order-none",
          embed
            ? "min-h-0"
            : "min-h-[58dvh] sm:min-h-[62dvh] lg:min-h-dvh",
        ].join(" ")}
        aria-label={t("shell.canvasLabel")}
      >
        <ArenaCanvas />
        {embed ? null : (
          <>
            <div className="pointer-events-none absolute inset-x-0 top-0 bg-gradient-to-b from-[#040b18]/70 via-[#040b18]/20 to-transparent px-3 py-2.5 sm:px-4 sm:py-3 lg:hidden">
              <p className="text-[10px] uppercase tracking-[0.16em] text-white/60 sm:text-[11px]">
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

      <aside
        className={[
          "z-20 order-2 flex w-full shrink-0 flex-col border-t border-white/10 bg-[var(--panel)]/95 backdrop-blur-md lg:order-none lg:w-[360px] lg:border-t-0 lg:border-r lg:border-white/10",
          "pb-[max(0.5rem,env(safe-area-inset-bottom))] lg:pb-0",
          panelOpen
            ? "max-h-[min(42dvh,22rem)] lg:max-h-none"
            : "max-h-[4.25rem] lg:max-h-none",
          "motion-safe:transition-[max-height] motion-safe:duration-300 motion-safe:ease-out",
          embed ? "lg:max-h-full lg:h-full" : "",
        ].join(" ")}
        aria-label={t("shell.panelLabel")}
      >
        <div className="h-0.5 w-full shrink-0 bg-gradient-to-r from-[var(--dinamo-blue)] via-white/80 to-[var(--accent-red)] dinamo-stripe" />

        <div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-5 sm:pt-4">
          <header className="dinamo-fade-up flex min-w-0 items-center gap-2.5 sm:gap-3">
            <BrandMark className="scale-90 sm:scale-100" />
            <div className="min-w-0 space-y-0.5">
              <p
                className={[
                  "truncate font-display tracking-[0.04em] text-white",
                  embed ? "text-base sm:text-xl" : "text-lg sm:text-2xl",
                ].join(" ")}
              >
                {t("brand.name")}
              </p>
              <p className="truncate text-[10px] uppercase tracking-[0.16em] text-[var(--ice-muted)] sm:text-xs sm:normal-case sm:tracking-normal">
                {t("brand.product")}
              </p>
            </div>
          </header>

          <button
            type="button"
            className="inline-flex min-h-11 min-w-11 shrink-0 items-center justify-center border border-white/15 bg-white/[0.03] px-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)] lg:hidden"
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
            "min-h-0 flex-1 flex-col gap-4 overflow-y-auto overscroll-contain px-4 pb-4 pt-3 sm:gap-5 sm:px-5 sm:pb-5 sm:pt-4",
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

          <div className="mt-auto space-y-2 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/45 sm:pt-4">
            <p>{t("shell.estimateBanner")}</p>
            <p>{t("shell.mockBanner")}</p>
          </div>
        </div>
      </aside>
    </div>
  );
}
