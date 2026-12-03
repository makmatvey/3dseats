"use client";

import dynamic from "next/dynamic";
import { useId, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { SelectionSummary } from "@/components/booking/SelectionSummary";
import { ArenaCanvasLoading } from "@/components/ui/ArenaCanvasLoading";
import { BrandMark } from "@/components/ui/BrandMark";
import { LocaleSwitcher } from "@/components/ui/LocaleSwitcher";
import { MatchSelect } from "@/components/ui/MatchSelect";
import { SeatPanel } from "@/components/ui/SeatPanel";
import { Link } from "@/i18n/navigation";
import { useViewerStore } from "@/lib/store/viewerStore";
import {
  resolveSeatFlowStep,
  SeatFlowStepper,
} from "./SeatFlowStepper";
import { SectorMap2D } from "./SectorMap2D";

const ArenaCanvas = dynamic(
  () =>
    import("@/components/scene/ArenaCanvas").then((mod) => mod.ArenaCanvas),
  {
    ssr: false,
    loading: () => <ArenaCanvasLoading />,
  },
);

export function SeatSelectionShell() {
  const t = useTranslations();
  const previewId = useId();
  const [previewOpen, setPreviewOpen] = useState(false);

  const matchId = useViewerStore((state) => state.matchId);
  const filterSection = useViewerStore((state) => state.filterSection);
  const filterRow = useViewerStore((state) => state.filterRow);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);

  const activeStep = useMemo(
    () =>
      resolveSeatFlowStep({
        matchId,
        filterSection,
        filterRow,
        selectedSeatId,
      }),
    [matchId, filterSection, filterRow, selectedSeatId],
  );

  return (
    <div
      className="flex min-h-dvh flex-col lg:flex-row"
      data-testid="seat-selection-shell"
    >
      <a href="#seat-pick-main" className="skip-link sr-only">
        {t("seatFlow.skipToPick")}
      </a>

      <aside
        id="seat-pick-main"
        tabIndex={-1}
        className="z-20 order-1 flex w-full shrink-0 flex-col border-b border-white/10 bg-[var(--panel)]/95 backdrop-blur-md lg:order-none lg:h-dvh lg:w-[420px] lg:overflow-y-auto lg:border-b-0 lg:border-r"
        aria-label={t("seatFlow.panelLabel")}
      >
        <div className="h-0.5 w-full shrink-0 bg-gradient-to-r from-[var(--dinamo-blue)] via-white/80 to-[var(--accent-red)] dinamo-stripe" />

        <div className="flex items-center justify-between gap-3 px-4 pt-3 sm:px-5 sm:pt-4">
          <header className="flex min-w-0 items-center gap-2.5 sm:gap-3">
            <BrandMark className="scale-90 sm:scale-100" />
            <div className="min-w-0 space-y-0.5">
              <p className="truncate font-display text-lg tracking-[0.04em] text-white sm:text-xl">
                {t("seatFlow.title")}
              </p>
              <p className="truncate text-[10px] uppercase tracking-[0.16em] text-[var(--ice-muted)] sm:text-xs sm:normal-case sm:tracking-normal">
                {t("brand.product")}
              </p>
            </div>
          </header>

          <Link
            href="/"
            className="inline-flex min-h-11 shrink-0 items-center border border-white/15 bg-white/[0.03] px-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]"
            data-testid="back-to-overview"
          >
            {t("seatFlow.backOverview")}
          </Link>
        </div>

        <div className="flex flex-col gap-4 px-4 pb-4 pt-3 sm:gap-5 sm:px-5 sm:pb-5 sm:pt-4">
          <LocaleSwitcher />
          <SeatFlowStepper active={activeStep} />
          <MatchSelect />
          <SectorMap2D disabled={!matchId} />
          <SeatPanel />
          <SelectionSummary />

          <div className="space-y-2 border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/45 sm:pt-4">
            <p>{t("shell.estimateBanner")}</p>
            <p>{t("shell.mockBanner")}</p>
          </div>
        </div>
      </aside>

      <section
        className="relative order-2 flex min-h-[36dvh] flex-1 flex-col lg:order-none lg:h-dvh lg:min-h-0"
        aria-label={t("seatFlow.previewLabel")}
      >
        <div className="flex items-center justify-between gap-3 border-b border-white/10 bg-[#040b18]/85 px-4 py-2.5 lg:absolute lg:inset-x-0 lg:top-0 lg:z-10 lg:border-b-0 lg:bg-gradient-to-b lg:from-[#040b18]/80 lg:to-transparent lg:px-5 lg:py-4">
          <p className="text-[11px] uppercase tracking-[0.16em] text-white/55">
            {t("seatFlow.previewCaption")}
          </p>
          <button
            type="button"
            className="inline-flex min-h-11 items-center border border-white/15 bg-white/[0.03] px-2.5 text-[11px] uppercase tracking-[0.12em] text-white/75 transition hover:border-white/35 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)] lg:hidden"
            aria-expanded={previewOpen}
            aria-controls={previewId}
            data-testid="toggle-3d-preview"
            onClick={() => setPreviewOpen((open) => !open)}
          >
            {previewOpen ? t("seatFlow.hidePreview") : t("seatFlow.showPreview")}
          </button>
        </div>

        <div
          id={previewId}
          className={[
            "relative min-h-0 flex-1",
            previewOpen ? "block" : "hidden lg:block",
          ].join(" ")}
          data-testid="seat-selection-preview"
        >
          <div className="absolute inset-0">
            <ArenaCanvas />
          </div>
          <p className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#040b18]/55 to-transparent px-5 py-4 text-[11px] uppercase tracking-[0.16em] text-white/40 lg:block">
            {t("seatFlow.previewHint")}
          </p>
        </div>
      </section>
    </div>
  );
}
