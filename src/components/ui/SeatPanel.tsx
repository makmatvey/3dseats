"use client";

import { useMemo } from "react";
import { useTranslations } from "next-intl";
import {
  listRows,
  listSeatsInRow,
  listSections,
} from "@/lib/seats/generatePlaceholderSeats";
import { useViewerStore } from "@/lib/store/viewerStore";

const fieldClass =
  "w-full border border-white/15 bg-[#0a1a33] px-3 py-2 text-sm text-white outline-none transition focus:border-[var(--accent-red)]";

export function SeatPanel() {
  const t = useTranslations("seat");
  const tCamera = useTranslations("camera");
  const seats = useViewerStore((state) => state.seats);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const filterSection = useViewerStore((state) => state.filterSection);
  const filterRow = useViewerStore((state) => state.filterRow);
  const cameraMode = useViewerStore((state) => state.cameraMode);
  const setFilterSection = useViewerStore((state) => state.setFilterSection);
  const setFilterRow = useViewerStore((state) => state.setFilterRow);
  const selectSeat = useViewerStore((state) => state.selectSeat);
  const clearSelection = useViewerStore((state) => state.clearSelection);
  const goOverview = useViewerStore((state) => state.goOverview);
  const goSeatView = useViewerStore((state) => state.goSeatView);
  const returnToSeat = useViewerStore((state) => state.returnToSeat);

  const sections = useMemo(() => listSections(seats), [seats]);
  const rows = useMemo(
    () => listRows(seats, filterSection),
    [seats, filterSection],
  );
  const rowSeats = useMemo(
    () => listSeatsInRow(seats, filterSection, filterRow),
    [seats, filterSection, filterRow],
  );

  const seat = seats.find((item) => item.id === selectedSeatId) ?? null;

  return (
    <section className="flex flex-col gap-3 border-t border-white/10 pt-4">
      <h2 className="text-[11px] uppercase tracking-[0.14em] text-white/50">
        {t("title")}
      </h2>

      <label className="flex flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-[0.12em] text-white/45">
          {t("section")}
        </span>
        <select
          className={fieldClass}
          value={filterSection ?? ""}
          onChange={(event) => {
            const value = event.target.value || null;
            setFilterSection(value);
            if (selectedSeatId) {
              const current = seats.find((item) => item.id === selectedSeatId);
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
          className={fieldClass}
          value={filterRow ?? ""}
          disabled={!filterSection}
          onChange={(event) => {
            const value = event.target.value || null;
            setFilterRow(value);
            if (selectedSeatId) {
              const current = seats.find((item) => item.id === selectedSeatId);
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
          className={fieldClass}
          value={selectedSeatId ?? ""}
          disabled={!filterSection || !filterRow}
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
              {item.status !== "available" ? ` (${t("unavailable")})` : ""}
            </option>
          ))}
        </select>
      </label>

      {seat ? (
        <div className="space-y-1">
          <p className="text-sm leading-relaxed text-white">
            {t("selected", {
              section: seat.section,
              row: seat.row,
              number: seat.number,
            })}
          </p>
          <p className="text-lg font-semibold text-white">
            {t("price", { price: seat.priceByn })}
          </p>
        </div>
      ) : (
        <p className="text-sm text-white/55">{t("none")}</p>
      )}

      <div className="flex flex-wrap gap-2">
        <button
          type="button"
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white disabled:opacity-35"
          disabled={!seat}
          onClick={goSeatView}
        >
          {t("viewFromSeat")}
        </button>
        <button
          type="button"
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white disabled:opacity-35"
          disabled={!seat || cameraMode !== "seat"}
          onClick={returnToSeat}
        >
          {tCamera("returnToSeat")}
        </button>
        <button
          type="button"
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white"
          onClick={goOverview}
        >
          {tCamera("overview")}
        </button>
        <button
          type="button"
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white disabled:opacity-35"
          disabled={!seat && !filterSection}
          onClick={clearSelection}
        >
          {t("clear")}
        </button>
      </div>

      <p className="text-[11px] leading-relaxed text-white/40">
        {t("panelHint")}
      </p>
    </section>
  );
}
