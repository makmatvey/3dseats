"use client";

import dynamic from "next/dynamic";
import { useId, useMemo, useState } from "react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SelectionSummary } from "@/components/booking/SelectionSummary";
import {
  resolveSeatFlowStep,
  SeatFlowStepper,
} from "@/components/seat/SeatFlowStepper";
import { SectorMap2D } from "@/components/seat/SectorMap2D";
import { useViewerStore } from "@/lib/store/viewerStore";
import { ArenaCanvasLoading } from "./ArenaCanvasLoading";
import { BrandMark } from "./BrandMark";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MatchSelect } from "./MatchSelect";
import { SeatPanel } from "./SeatPanel";
import { ShellNav } from "./ShellNav";

const ArenaCanvas = dynamic(
  () =>
    import("@/components/scene/ArenaCanvas").then((mod) => mod.ArenaCanvas),
  {
    ssr: false,
    loading: () => <ArenaCanvasLoading />,
  },
);

/**
 * Dedicated seat-selection chrome on `/seats` (DSE-35).
 * Panel picks never force a camera fly — use SeatPanel “view from seat”.
 */
export function SeatFlowShell() {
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
      className="relative min-h-dvh overflow-hidden"
      data-testid="seat-selection-shell"
    >
      <div
        className="pointer-events-none absolute inset-0 dinamo-ice-sheen opacity-40"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -left-24 top-16 h-64 w-64 rounded-full bg-[var(--dinamo-blue)]/20 blur-3xl dinamo-glow-breathe"
        aria-hidden
      />
      <div
        className="pointer-events-none absolute -right-16 bottom-10 h-72 w-72 rounded-full bg-[var(--accent-red)]/12 blur-3xl"
        aria-hidden
      />

      <a href="#seat-flow" className="skip-link sr-only">
        {t("nav.skipToSeats")}
      </a>

      <div className="relative mx-auto flex w-full max-w-6xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <header className="dinamo-fade-up flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <BrandMark />
            <div className="min-w-0 space-y-1">
              <p className="truncate font-display text-2xl tracking-[0.04em] text-white sm:text-3xl">
                {t("seatFlow.title")}
              </p>
              <p className="truncate text-xs uppercase tracking-[0.18em] text-[var(--ice-muted)]">
                {t("brand.product")} · {t("nav.seats")}
              </p>
            </div>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <ShellNav />
            <LocaleSwitcher />
          </div>
        </header>

        <div className="dinamo-fade-up dinamo-fade-up-delay-1 h-0.5 w-full bg-gradient-to-r from-[var(--dinamo-blue)] via-white/70 to-[var(--accent-red)] dinamo-stripe" />

        <SeatFlowStepper active={activeStep} />

        <section
          id="seat-flow"
          className="dinamo-fade-up dinamo-fade-up-delay-2 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
          aria-label={t("seatFlow.panelLabel")}
        >
          <div className="flex flex-col gap-5 border border-white/10 bg-[var(--surface-glass)] p-4 sm:p-5">
            <div>
              <p className="font-display text-2xl tracking-[0.03em] text-white sm:text-3xl">
                {t("nav.seatsHero")}
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed text-white/65">
                {t("nav.seatsLead")}
              </p>
            </div>
            <SectorMap2D disabled={!matchId} />
            <div className="mt-auto flex flex-wrap gap-2">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center border border-white/20 bg-[var(--dinamo-blue)]/80 px-4 text-[11px] uppercase tracking-[0.14em] text-white transition hover:bg-[var(--dinamo-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]"
                data-testid="back-to-overview"
              >
                {t("nav.toOverview")}
              </Link>
            </div>
            <p className="text-[11px] leading-relaxed text-white/40">
              {t("shell.estimateBanner")}
            </p>
          </div>

          <div className="flex flex-col gap-5 border border-white/10 bg-[var(--panel)]/90 p-4 backdrop-blur-md sm:p-5">
            <MatchSelect />
            <SeatPanel />
            <SelectionSummary />
            <p className="mt-auto border-t border-white/10 pt-3 text-[11px] leading-relaxed text-white/45">
              {t("shell.mockBanner")}
            </p>
          </div>
        </section>

        <section
          className="dinamo-fade-up dinamo-fade-up-delay-3 border border-white/10 bg-[var(--panel)]/70"
          aria-label={t("seatFlow.previewLabel")}
        >
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-2.5 sm:px-5">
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
              "relative min-h-[280px] sm:min-h-[360px]",
              previewOpen ? "block" : "hidden lg:block",
            ].join(" ")}
            data-testid="seat-selection-preview"
          >
            <div className="absolute inset-0">
              <ArenaCanvas />
            </div>
            <p className="pointer-events-none absolute inset-x-0 bottom-0 hidden bg-gradient-to-t from-[#030914]/70 to-transparent px-5 py-4 text-[11px] uppercase tracking-[0.16em] text-white/40 lg:block">
              {t("seatFlow.previewHint")}
            </p>
          </div>
        </section>
      </div>
    </div>
  );
}
