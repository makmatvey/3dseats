"use client";

import { useMemo, useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { nextFocusableSeatIndex } from "@/lib/a11y";
import {
  listRows,
  listSeatsInRow,
  listSections,
} from "@/lib/seats/generatePlaceholderSeats";
import { useViewerStore } from "@/lib/store/viewerStore";

const fieldClass =
  "w-full border border-[var(--line)] bg-[var(--field)] px-3 py-2.5 text-sm text-white outline-none transition focus-visible:border-[var(--accent-red)] focus-visible:ring-2 focus-visible:ring-[var(--accent-red)]/50 disabled:cursor-not-allowed disabled:opacity-45";

const buttonClass =
  "border border-[var(--line-strong)] bg-white/[0.02] px-3 py-2 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/45 hover:bg-white/[0.05] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)] disabled:opacity-35";

const SEAT_GRID_COLS = 7;

export function SeatPanel() {
  const t = useTranslations("seat");
  const tCamera = useTranslations("camera");
  const seats = useViewerStore((state) => state.seats);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const filterSection = useViewerStore((state) => state.filterSection);
  const filterRow = useViewerStore((state) => state.filterRow);
  const cameraMode = useViewerStore((state) => state.cameraMode);
  const matchId = useViewerStore((state) => state.matchId);
  const setFilterSection = useViewerStore((state) => state.setFilterSection);
  const setFilterRow = useViewerStore((state) => state.setFilterRow);
  const selectSeat = useViewerStore((state) => state.selectSeat);
  const clearSelection = useViewerStore((state) => state.clearSelection);
  const goOverview = useViewerStore((state) => state.goOverview);
  const goSeatView = useViewerStore((state) => state.goSeatView);
  const returnToSeat = useViewerStore((state) => state.returnToSeat);

  const seatButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const [focusIndex, setFocusIndex] = useState(0);

  const sections = useMemo(() => listSections(seats), [seats]);
  const rows = useMemo(
    () => listRows(seats, filterSection),
    [seats, filterSection],
  );
  const rowSeats = useMemo(
    () => listSeatsInRow(seats, filterSection, filterRow),
    [seats, filterSection, filterRow],
  );

  const gridItems = useMemo(
    () =>
      rowSeats.map((item) => ({
        id: item.id,
        available: item.status === "available",
      })),
    [rowSeats],
  );

  const seat = seats.find((item) => item.id === selectedSeatId) ?? null;
  const availableInRow = rowSeats.filter(
    (item) => item.status === "available",
  ).length;
  const mapReady = seats.length > 0;
  const awaitingMatch = !matchId;

  const moveSeatFocus = (key: string) => {
    const next = nextFocusableSeatIndex(
      gridItems,
      focusIndex,
      key,
      SEAT_GRID_COLS,
    );
    if (next < 0) {
      return;
    }
    setFocusIndex(next);
    seatButtonRefs.current[next]?.focus();
  };

  return (
    <section
      className="flex flex-col gap-3 border-t border-white/10 pt-4"
      aria-labelledby="seat-panel-heading"
    >
      <div className="flex items-baseline justify-between gap-3">
        <h2
          id="seat-panel-heading"
          className="text-[11px] uppercase tracking-[0.16em] text-white/50"
        >
          {t("title")}
        </h2>
        {mapReady && filterSection && filterRow ? (
          <p className="text-[11px] tabular-nums text-[var(--ice-muted)]">
            {t("availableCount", { count: availableInRow })}
          </p>
        ) : null}
      </div>

      {awaitingMatch ? (
        <p className="text-sm text-white/50">{t("waitingMatch")}</p>
      ) : null}

      {!awaitingMatch && !mapReady ? (
        <p className="text-sm text-white/50" aria-live="polite">
          {t("mapLoading")}
        </p>
      ) : null}

      {mapReady ? (
        <>
          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">
              {t("section")}
            </span>
            <select
              data-testid="seat-section"
              className={fieldClass}
              value={filterSection ?? ""}
              aria-label={t("section")}
              onChange={(event) => {
                const value = event.target.value || null;
                setFilterSection(value);
                setFocusIndex(0);
                if (selectedSeatId) {
                  const current = seats.find(
                    (item) => item.id === selectedSeatId,
                  );
                  if (current && value && current.section !== value) {
                    selectSeat(null);
                  }
                }
              }}
            >
              <option value="">{t("sectionAll")}</option>
              {sections.map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">
              {t("row")}
            </span>
            <select
              data-testid="seat-row"
              className={fieldClass}
              value={filterRow ?? ""}
              disabled={!filterSection}
              aria-label={t("row")}
              onChange={(event) => {
                const value = event.target.value || null;
                setFilterRow(value);
                setFocusIndex(0);
                if (selectedSeatId) {
                  const current = seats.find(
                    (item) => item.id === selectedSeatId,
                  );
                  if (current && value && current.row !== value) {
                    selectSeat(null);
                  }
                }
              }}
            >
              <option value="">{t("rowAll")}</option>
              {rows.map((row) => (
                <option key={row} value={row}>
                  {row}
                </option>
              ))}
            </select>
          </label>

          <label className="flex flex-col gap-1.5">
            <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">
              {t("seatNumber")}
            </span>
            <select
              data-testid="seat-number"
              className={fieldClass}
              value={selectedSeatId ?? ""}
              disabled={!filterSection || !filterRow}
              aria-label={t("seatNumber")}
              onChange={(event) => {
                const value = event.target.value;
                if (!value) {
                  selectSeat(null);
                  return;
                }
                selectSeat(value, { fly: false });
              }}
            >
              <option value="">{t("seatPick")}</option>
              {rowSeats.map((item) => (
                <option
                  key={item.id}
                  value={item.id}
                  disabled={item.status !== "available"}
                >
                  {item.number}
                  {item.status !== "available"
                    ? ` (${t("unavailable")})`
                    : ""}
                </option>
              ))}
            </select>
          </label>

          {filterSection && filterRow && rowSeats.length > 0 ? (
            <div
              className="grid grid-cols-7 gap-1.5 sm:grid-cols-8"
              role="listbox"
              aria-label={t("seatGridLabel")}
              aria-activedescendant={
                rowSeats[focusIndex]
                  ? `seat-option-${rowSeats[focusIndex]!.id}`
                  : undefined
              }
              onKeyDown={(event) => {
                if (
                  [
                    "ArrowRight",
                    "ArrowLeft",
                    "ArrowUp",
                    "ArrowDown",
                    "Home",
                    "End",
                  ].includes(event.key)
                ) {
                  event.preventDefault();
                  moveSeatFocus(event.key);
                }
              }}
            >
              {rowSeats.map((item, index) => {
                const selected = item.id === selectedSeatId;
                const available = item.status === "available";
                const isFocusTarget =
                  available &&
                  (focusIndex === index ||
                    (focusIndex >= rowSeats.length &&
                      index ===
                        gridItems.findIndex((entry) => entry.available)));
                return (
                  <button
                    key={item.id}
                    id={`seat-option-${item.id}`}
                    ref={(node) => {
                      seatButtonRefs.current[index] = node;
                    }}
                    type="button"
                    role="option"
                    aria-selected={selected}
                    aria-label={t("seatOptionLabel", {
                      number: item.number,
                      status: available ? t("available") : t("unavailable"),
                    })}
                    disabled={!available}
                    tabIndex={isFocusTarget ? 0 : -1}
                    className={
                      selected
                        ? "border border-[var(--accent-red)] bg-[var(--accent-red-soft)] py-1.5 text-xs font-semibold text-white transition duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                        : available
                          ? "border border-[var(--line)] bg-[var(--field)] py-1.5 text-xs text-white/85 transition duration-200 hover:border-white/45 hover:bg-white/[0.04] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]"
                          : "border border-white/10 bg-white/[0.03] py-1.5 text-xs text-white/25"
                    }
                    onFocus={() => setFocusIndex(index)}
                    onClick={() => selectSeat(item.id, { fly: false })}
                  >
                    {item.number}
                  </button>
                );
              })}
            </div>
          ) : null}
        </>
      ) : null}

      {seat ? (
        <div
          data-testid="seat-selected"
          className="space-y-1 border border-[var(--line)] border-l-[3px] border-l-[var(--accent-red)] bg-white/[0.03] px-3 py-2.5"
          aria-live="polite"
        >
          <p className="text-sm leading-relaxed text-white">
            {t("selected", {
              section: seat.section,
              row: seat.row,
              number: seat.number,
            })}
          </p>
          <p className="font-display text-xl tracking-wide text-white">
            {t("price", { price: seat.priceByn })}
          </p>
        </div>
      ) : mapReady ? (
        <p className="text-sm text-white/55" aria-live="polite">
          {t("none")}
        </p>
      ) : null}

      <div className="flex flex-wrap gap-2" role="group" aria-label={t("actionsLabel")}>
        <button
          type="button"
          data-testid="view-from-seat"
          className={buttonClass}
          disabled={!seat}
          onClick={goSeatView}
        >
          {t("viewFromSeat")}
        </button>
        <button
          type="button"
          data-testid="return-to-seat"
          className={buttonClass}
          disabled={!seat || cameraMode !== "seat"}
          onClick={returnToSeat}
        >
          {tCamera("returnToSeat")}
        </button>
        <button
          type="button"
          data-testid="camera-overview"
          className={buttonClass}
          onClick={goOverview}
        >
          {tCamera("overview")}
        </button>
        <button
          type="button"
          className={buttonClass}
          disabled={!seat && !filterSection}
          onClick={clearSelection}
        >
          {t("clear")}
        </button>
      </div>

      <p className="text-[11px] leading-relaxed text-white/40">{t("panelHint")}</p>
    </section>
  );
}
