"use client";

import { useMemo, type CSSProperties } from "react";
import { useTranslations } from "next-intl";
import { listEstimateSectionIds } from "@/lib/seats/generatePlaceholderSeats";
import { useViewerStore } from "@/lib/store/viewerStore";
import { sectionStats } from "./sectionStats";

/** Visual ring order for the estimate bowl (not surveyed Minsk-Arena plan). */
const RING: ReadonlyArray<{
  section: string;
  style: CSSProperties;
}> = [
  { section: "A1", style: { gridArea: "1 / 3 / 2 / 4" } },
  { section: "A2", style: { gridArea: "1 / 4 / 2 / 5" } },
  { section: "A3", style: { gridArea: "1 / 5 / 2 / 6" } },
  { section: "B1", style: { gridArea: "2 / 6 / 3 / 7" } },
  { section: "B2", style: { gridArea: "3 / 6 / 4 / 7" } },
  { section: "B3", style: { gridArea: "4 / 6 / 5 / 7" } },
  { section: "C3", style: { gridArea: "5 / 5 / 6 / 6" } },
  { section: "C2", style: { gridArea: "5 / 4 / 6 / 5" } },
  { section: "C1", style: { gridArea: "5 / 3 / 6 / 4" } },
  { section: "D3", style: { gridArea: "4 / 1 / 5 / 2" } },
  { section: "D2", style: { gridArea: "3 / 1 / 4 / 2" } },
  { section: "D1", style: { gridArea: "2 / 1 / 3 / 2" } },
];

type SectorMap2DProps = {
  disabled?: boolean;
};

export function SectorMap2D({ disabled = false }: SectorMap2DProps) {
  const t = useTranslations("seatFlow");
  const seats = useViewerStore((state) => state.seats);
  const filterSection = useViewerStore((state) => state.filterSection);
  const setFilterSection = useViewerStore((state) => state.setFilterSection);
  const selectSeat = useViewerStore((state) => state.selectSeat);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);

  const known = useMemo(() => new Set(listEstimateSectionIds()), []);
  const statsBySection = useMemo(() => {
    const map = new Map<string, ReturnType<typeof sectionStats>>();
    for (const section of known) {
      map.set(section, sectionStats(seats, section));
    }
    return map;
  }, [seats, known]);

  const mapReady = seats.length > 0;

  return (
    <section
      className="flex flex-col gap-3"
      aria-labelledby="sector-map-heading"
      data-testid="sector-map-2d"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="sector-map-heading"
          className="text-[11px] uppercase tracking-[0.16em] text-white/50"
        >
          {t("mapTitle")}
        </h2>
        <p className="text-[10px] uppercase tracking-[0.12em] text-white/35">
          {t("mapEstimate")}
        </p>
      </div>

      {!mapReady ? (
        <p className="text-sm text-white/50" aria-live="polite">
          {t("mapWaiting")}
        </p>
      ) : (
        <div
          className="relative mx-auto grid w-full max-w-md grid-cols-6 grid-rows-5 gap-1.5 rounded-sm border border-white/10 bg-[#07101f]/80 p-2 sm:gap-2 sm:p-3"
          role="group"
          aria-label={t("mapLabel")}
        >
          <div
            className="relative flex items-center justify-center border border-[var(--ice)]/35 bg-[linear-gradient(180deg,rgba(210,232,255,0.16),rgba(140,180,220,0.08))]"
            style={{ gridArea: "2 / 3 / 5 / 5" }}
            aria-hidden
          >
            <span className="font-display text-xs tracking-[0.2em] text-white/45 sm:text-sm">
              {t("iceLabel")}
            </span>
          </div>

          {RING.map(({ section, style }) => {
            const stats = statsBySection.get(section);
            const selected = filterSection === section;
            const empty = !stats || stats.available === 0;
            return (
              <button
                key={section}
                type="button"
                style={style}
                data-testid={`sector-${section}`}
                disabled={disabled || empty}
                aria-pressed={selected}
                aria-label={t("sectorOption", {
                  section,
                  available: stats?.available ?? 0,
                  total: stats?.total ?? 0,
                })}
                className={[
                  "min-h-11 border px-1 py-1.5 text-center transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]",
                  selected
                    ? "border-[var(--accent-red)] bg-[var(--accent-red-soft)] text-white"
                    : empty
                      ? "cursor-not-allowed border-white/10 bg-white/[0.02] text-white/25"
                      : "border-[var(--line)] bg-[var(--field)] text-white/85 hover:border-white/45 hover:bg-white/[0.05]",
                ].join(" ")}
                onClick={() => {
                  if (selected) {
                    return;
                  }
                  setFilterSection(section);
                  if (selectedSeatId) {
                    selectSeat(null);
                  }
                }}
              >
                <span className="block font-display text-sm tracking-wide">
                  {section}
                </span>
                <span className="mt-0.5 block text-[10px] tabular-nums text-white/55">
                  {stats
                    ? t("sectorAvail", { count: stats.available })
                    : "—"}
                </span>
                {stats?.minPriceByn != null ? (
                  <span className="mt-0.5 block text-[10px] tabular-nums text-[var(--ice-muted)]">
                    {t("fromPrice", { price: stats.minPriceByn })}
                  </span>
                ) : null}
              </button>
            );
          })}
        </div>
      )}

      <p className="text-[11px] leading-relaxed text-white/40">{t("mapHint")}</p>
    </section>
  );
}
