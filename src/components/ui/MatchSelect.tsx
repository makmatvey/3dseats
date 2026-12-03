"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { getTicketingAdapter } from "@/lib/ticketing";
import type { DemoMatchSummary } from "@/lib/ticketing/types";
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

function formatOptionLabel(match: DemoMatchSummary, locale: string): string {
  const when = formatMatchWhen(match.startsAt, locale);
  const opponent = match.awayTeam.replace(/^\[DEMO\]\s*/i, "");
  return `${when} · ${opponent}`;
}

export function MatchSelect() {
  const t = useTranslations("match");
  const locale = useLocale();
  const [matches, setMatches] = useState<DemoMatchSummary[]>([]);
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
          data-testid="match-select"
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
              {formatOptionLabel(match, locale)}
            </option>
          ))}
        </select>
      </label>

      {listState === "error" || seatsState === "error" ? (
        <p
          className="text-xs leading-relaxed text-[var(--accent-red)]"
          role="alert"
        >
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
        <div className="space-y-1.5 border-l-2 border-[var(--accent-red)] bg-white/[0.03] py-2.5 pl-3 pr-2 text-xs leading-relaxed text-white/65">
          <p className="font-medium text-white/90">
            {t("vsLine", {
              home: selected.homeTeam,
              away: selected.awayTeam.replace(/^\[DEMO\]\s*/i, ""),
            })}
          </p>
          <p className="text-white/85">{formatMatchWhen(selected.startsAt, locale)}</p>
          <p>{selected.venue}</p>
          <div className="flex flex-wrap items-center gap-2 pt-0.5">
            <span className="border border-white/15 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-white/55">
              {selected.competition}
            </span>
            <span className="border border-[var(--accent-red)]/40 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-red)]">
              {t(`demand.${selected.demand}`)}
            </span>
            <span className="text-[10px] uppercase tracking-[0.14em] text-[var(--ice-muted)]">
              {t("demoBadge")}
            </span>
          </div>
          <p className="text-[10px] leading-relaxed text-white/40">
            {t("calendarHint")}
          </p>
        </div>
      ) : null}
    </div>
  );
}
