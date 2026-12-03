"use client";

import { useTranslations } from "next-intl";
import { useViewerStore } from "@/lib/store/viewerStore";

export function SeatPanel() {
  const t = useTranslations("seat");
  const tCamera = useTranslations("camera");
  const seats = useViewerStore((state) => state.seats);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const clearSelection = useViewerStore((state) => state.clearSelection);
  const goOverview = useViewerStore((state) => state.goOverview);
  const goSeatView = useViewerStore((state) => state.goSeatView);

  const seat = seats.find((item) => item.id === selectedSeatId) ?? null;

  return (
    <section className="flex flex-col gap-3 border-t border-white/10 pt-4">
      <h2 className="text-[11px] uppercase tracking-[0.14em] text-white/50">
        {t("title")}
      </h2>

      {seat ? (
        <div className="space-y-2">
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
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white"
          onClick={goOverview}
        >
          {tCamera("overview")}
        </button>
        <button
          type="button"
          className="border border-white/20 px-3 py-1.5 text-xs uppercase tracking-wide text-white/80 transition hover:border-white/40 hover:text-white disabled:opacity-35"
          disabled={!seat}
          onClick={clearSelection}
        >
          {t("clear")}
        </button>
      </div>
    </section>
  );
}
