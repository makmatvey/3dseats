"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import type { MatchSummary } from "@/lib/matches/types";
import { resolveSeatMap } from "@/lib/seats/resolveSeatMap";
import { getTicketingAdapter } from "@/lib/ticketing";
import { useViewerStore } from "@/lib/store/viewerStore";

type LoadState = "idle" | "loading" | "ready" | "empty" | "error";

const fieldClass =
  "w-full truncate border border-[var(--line)] bg-[var(--field)] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[var(--accent-red)] disabled:cursor-wait disabled:opacity-60";

function formatMatchWhen(startsAt: string, locale: string): string {
  const date = new Date(startsAt);
  if (Number.isNaN(date.getTime())) {
    return startsAt;
  }

  return new Intl.DateTimeFormat(locale, {
    weekday: "short",
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  }).format(date);
}

export function MatchSelect() {
  const t = useTranslations("match");
  const locale = useLocale();
  const [matches, setMatches] = useState<MatchSummary[]>([]);
  const [listState, setListState] = useState<LoadState>("loading");
  const [seatsState, setSeatsState] = useState<LoadState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const matchId = useViewerStore((state) => state.matchId);
  const setMatchId = useViewerStore((state) => state.setMatchId);
  const setSeats = useViewerStore((state) => state.setSeats);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setListState("loading");
      setErrorMessage(null);

      try {
        const adapter = getTicketingAdapter();
        const list = await adapter.listMatches();
        if (cancelled) {
          return;
        }

        setMatches(list);
        if (list.length === 0) {
          setListState("empty");
          return;
        }

        setListState("ready");
        const initial = list[0];
        if (initial) {
          setMatchId(initial.id);
        }
      } catch (error) {
        if (cancelled) {
          return;
        }
        setMatches([]);
        setListState("error");
        setErrorMessage(
          error instanceof Error ? error.message : t("errorUnknown"),
        );
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [setMatchId, t]);

  useEffect(() => {
    if (!matchId) {
      setSeatsState("idle");
      return;
    }

    let cancelled = false;

    async function loadSeats() {
      setSeatsState("loading");
      setSeats([]);

      try {
        // Prefer club-provided seats.json when present; else DEMO/mock estimate map.
        const official = await resolveSeatMap();
        if (cancelled) {
          return;
        }
        if (official.source === "official-json") {
          setSeats(official.seats);
          setSeatsState(official.seats.length === 0 ? "empty" : "ready");
          return;
        }

        const adapter = getTicketingAdapter();
        const seats = await adapter.getSeatMap(matchId!);
        if (cancelled) {
          return;
        }
        setSeats(seats);
        setSeatsState(seats.length === 0 ? "empty" : "ready");
      } catch (error) {
        if (cancelled) {
          return;
        }
        setSeats([]);
        setSeatsState("error");
        setErrorMessage(
          error instanceof Error ? error.message : t("errorUnknown"),
        );
      }
    }

    void loadSeats();
    return () => {
      cancelled = true;
    };
  }, [matchId, setSeats, t]);

  const selected = matches.find((match) => match.id === matchId) ?? null;
  const busy = listState === "loading" || seatsState === "loading";

  return (
    <div className="flex min-w-0 flex-col gap-2.5">
      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="text-[11px] uppercase tracking-[0.16em] text-white/50">
          {t("label")}
        </span>
        <select
          className={fieldClass}
          value={matchId ?? ""}
          disabled={listState !== "ready"}
          aria-busy={busy}
          onChange={(event) => setMatchId(event.target.value)}
        >
          {listState === "loading" ? (
            <option value="">{t("loading")}</option>
          ) : null}
          {listState === "empty" ? (
            <option value="">{t("empty")}</option>
          ) : null}
          {listState === "error" ? (
            <option value="">{t("error")}</option>
          ) : null}
          {listState === "ready" && matches.length === 0 ? (
            <option value="">{t("placeholder")}</option>
          ) : null}
          {matches.map((match) => (
            <option key={match.id} value={match.id}>
              {match.homeTeam} — {match.awayTeam}
            </option>
          ))}
        </select>
      </label>

      {listState === "error" || seatsState === "error" ? (
        <p className="text-xs leading-relaxed text-[var(--accent-red)]" role="alert">
          {t("errorDetail", { message: errorMessage ?? t("errorUnknown") })}
        </p>
      ) : null}

      {listState === "empty" ? (
        <p className="text-xs leading-relaxed text-white/50">{t("emptyHint")}</p>
      ) : null}

      {seatsState === "loading" ? (
        <p className="text-xs text-white/45" aria-live="polite">
          {t("seatsLoading")}
        </p>
      ) : null}

      {seatsState === "empty" ? (
        <p className="text-xs text-white/50">{t("seatsEmpty")}</p>
      ) : null}

      {selected && listState === "ready" ? (
        <div className="space-y-1 border-l-2 border-[var(--accent-red)] bg-white/[0.03] py-2 pl-3 pr-2 text-xs leading-relaxed text-white/65">
          <p className="font-medium text-white/85">
            {formatMatchWhen(selected.startsAt, locale)}
          </p>
          <p>{selected.venue}</p>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--ice-muted)]">
            {t("demoBadge")}
          </p>
        </div>
      ) : null}
    </div>
  );
}
