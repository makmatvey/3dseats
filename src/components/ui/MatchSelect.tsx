"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";
import type { MatchSummary } from "@/lib/matches/types";
import { getTicketingAdapter } from "@/lib/ticketing";
import { useViewerStore } from "@/lib/store/viewerStore";

export function MatchSelect() {
  const t = useTranslations("match");
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const matchId = useViewerStore((state) => state.matchId);
  const setMatchId = useViewerStore((state) => state.setMatchId);
  const setSeats = useViewerStore((state) => state.setSeats);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      const adapter = getTicketingAdapter();
      const list = await adapter.listMatches();
      if (cancelled) {
        return;
      }
      setMatches(list);
      const initial = list[0];
      if (initial) {
        setMatchId(initial.id);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [setMatchId]);

  useEffect(() => {
    if (!matchId) {
      return;
    }

    let cancelled = false;

    async function loadSeats() {
      const adapter = getTicketingAdapter();
      const seats = await adapter.getSeatMap(matchId!);
      if (!cancelled) {
        setSeats(seats);
      }
    }

    void loadSeats();
    return () => {
      cancelled = true;
    };
  }, [matchId, setSeats]);

  return (
    <label className="flex min-w-0 flex-col gap-1.5">
      <span className="text-[11px] uppercase tracking-[0.14em] text-white/50">
        {t("label")}
      </span>
      <select
        className="w-full truncate border border-white/15 bg-[#0a1a33] px-3 py-2 text-sm text-white outline-none transition focus:border-[var(--accent-red)]"
        value={matchId ?? ""}
        onChange={(event) => setMatchId(event.target.value)}
      >
        {matches.length === 0 ? (
          <option value="">{t("placeholder")}</option>
        ) : null}
        {matches.map((match) => (
          <option key={match.id} value={match.id}>
            {match.homeTeam} — {match.awayTeam}
          </option>
        ))}
      </select>
    </label>
  );
}
