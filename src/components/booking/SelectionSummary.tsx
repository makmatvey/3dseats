"use client";

import { useTranslations } from "next-intl";
import { useViewerStore } from "@/lib/store/viewerStore";

/**
 * Selection checkout strip.
 * Mock ticketing only — never claims a purchase or hold succeeded.
 */
export function SelectionSummary() {
  const t = useTranslations("booking");
  const seats = useViewerStore((state) => state.seats);
  const selectedSeatId = useViewerStore((state) => state.selectedSeatId);
  const matchId = useViewerStore((state) => state.matchId);
  const seat = seats.find((item) => item.id === selectedSeatId) ?? null;

  if (!seat) {
    return (
      <section className="border-t border-white/10 pt-4">
        <h2 className="text-[11px] uppercase tracking-[0.16em] text-white/50">
          {t("title")}
        </h2>
        <p className="mt-2 text-sm text-white/50">{t("idle")}</p>
      </section>
    );
  }

  return (
    <section className="border-t border-white/10 pt-4">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-[11px] uppercase tracking-[0.16em] text-white/50">
          {t("title")}
        </h2>
        <span className="border border-[var(--accent-red)]/55 bg-[var(--accent-red-soft)] px-1.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-red)]">
          {t("demoBadge")}
        </span>
      </div>

      <div className="mt-3 space-y-2 border border-[var(--line)] bg-[var(--field)]/70 px-3 py-3">
        <p className="text-sm text-white">
          {t("seatLine", {
            section: seat.section,
            row: seat.row,
            number: seat.number,
          })}
        </p>
        <p className="font-display text-2xl tracking-wide text-white">
          {t("price", { price: seat.priceByn })}
        </p>
        {matchId ? (
          <p className="text-[11px] uppercase tracking-[0.12em] text-white/40">
            {t("matchRef", { id: matchId })}
          </p>
        ) : null}
      </div>

      <button
        type="button"
        disabled
        aria-disabled="true"
        className="mt-4 w-full cursor-not-allowed border border-white/15 bg-white/[0.04] px-3 py-2.5 text-xs uppercase tracking-[0.14em] text-white/45"
        title={t("disabledHint")}
      >
        {t("ctaDisabled")}
      </button>

      <p className="mt-2 text-[11px] leading-relaxed text-white/40">
        {t("demoNotice")}
      </p>
    </section>
  );
}
