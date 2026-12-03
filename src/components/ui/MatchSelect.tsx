"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import {
  getTicketingAdapter,
  isDemoTicketingError,
  type DemoMatchSummary,
} from "@/lib/ticketing";
import { useViewerStore } from "@/lib/store/viewerStore";
import { useOnlineStatus } from "./useOnlineStatus";

type LoadState = "idle" | "loading" | "ready" | "empty" | "error" | "offline";

const fieldClass =
  "w-full truncate border border-[var(--line)] bg-[var(--field)] px-3 py-2.5 text-sm text-white outline-none transition focus:border-[var(--accent-red)] disabled:cursor-wait disabled:opacity-60";

const retryClass =
  "self-start border border-white/20 bg-white/[0.03] px-2.5 py-1.5 text-[11px] uppercase tracking-[0.12em] text-white/80 transition hover:border-white/40 hover:text-white";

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

function errorCopy(
  error: unknown,
  offlineDemo: string,
  errorUnknown: string,
): { state: "error" | "offline"; message: string } {
  if (isDemoTicketingError(error) && error.code === "demo_network") {
    return { state: "offline", message: offlineDemo };
  }
  if (error instanceof Error) {
    return { state: "error", message: error.message };
  }
  return { state: "error", message: errorUnknown };
}

export function MatchSelect() {
  const t = useTranslations("match");
  const locale = useLocale();
  const online = useOnlineStatus();
  const [matches, setMatches] = useState<DemoMatchSummary[]>([]);
  const [listState, setListState] = useState<LoadState>("loading");
  const [seatsState, setSeatsState] = useState<LoadState>("idle");
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [reloadToken, setReloadToken] = useState(0);
  const matchId = useViewerStore((state) => state.matchId);
  const setMatchId = useViewerStore((state) => state.setMatchId);
  const setSeats = useViewerStore((state) => state.setSeats);

  useEffect(() => {
    let cancelled = false;

    async function load() {
      setListState("loading");
      setErrorMessage(null);

      if (!online) {
        setMatches([]);
        setListState("offline");
        setErrorMessage(t("offlineHint"));
        return;
      }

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
        const currentId = useViewerStore.getState().matchId;
        const stillValid = list.some((match) => match.id === currentId);
        if (!stillValid) {
          const initial = list[0];
          if (initial) {
            setMatchId(initial.id);
          }
        }
      } catch (error) {
        if (cancelled) {
          return;
        }
        setMatches([]);
        const mapped = errorCopy(error, t("offlineDemo"), t("errorUnknown"));
        setListState(mapped.state);
        setErrorMessage(mapped.message);
      }
    }

    void load();
    return () => {
      cancelled = true;
    };
  }, [setMatchId, t, reloadToken, online]);

  useEffect(() => {
    if (!matchId || listState !== "ready") {
      if (listState !== "ready") {
        setSeatsState("idle");
      }
      return;
    }

    let cancelled = false;

    async function loadSeats() {
      setSeatsState("loading");
      setSeats([]);

      if (!online) {
        setSeatsState("offline");
        setErrorMessage(t("offlineHint"));
        return;
      }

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
        const mapped = errorCopy(error, t("offlineDemo"), t("errorUnknown"));
        setSeatsState(mapped.state);
        setErrorMessage(mapped.message);
      }
    }

    void loadSeats();
    return () => {
      cancelled = true;
    };
  }, [matchId, setSeats, t, reloadToken, online, listState]);

  const selected = matches.find((match) => match.id === matchId) ?? null;
  const busy = listState === "loading" || seatsState === "loading";
  const showRetry =
    listState === "error" ||
    listState === "offline" ||
    seatsState === "error" ||
    seatsState === "offline";

  function retry() {
    setReloadToken((token) => token + 1);
  }

  return (
    <div className="flex min-w-0 flex-col gap-2.5" data-testid="match-select-root">
      <div
        className="flex items-center justify-between gap-2"
        aria-live="polite"
      >
        <span className="text-[11px] uppercase tracking-[0.16em] text-white/50">
          {t("label")}
        </span>
        {!online ? (
          <span
            className="border border-[var(--accent-red)]/50 px-1.5 py-0.5 text-[10px] uppercase tracking-[0.14em] text-[var(--accent-red)]"
            data-testid="match-offline-badge"
          >
            {t("offlineBadge")}
          </span>
        ) : null}
      </div>

      <label className="flex min-w-0 flex-col gap-1.5">
        <span className="sr-only">{t("label")}</span>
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
          {listState === "offline" ? (
            <option value="">{t("offline")}</option>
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

      {listState === "loading" ? (
        <p
          className="text-xs text-white/45 dinamo-pulse-soft"
          aria-live="polite"
          data-testid="match-loading"
        >
          {t("loadingHint")}
        </p>
      ) : null}

      {listState === "empty" ? (
        <div
          className="space-y-1 border border-white/10 bg-white/[0.03] px-3 py-2 text-xs leading-relaxed text-white/55"
          data-testid="match-empty"
        >
          <p>{t("emptyHint")}</p>
          <p className="text-[10px] uppercase tracking-[0.14em] text-[var(--ice-muted)]">
            {t("demoBadge")}
          </p>
        </div>
      ) : null}

      {listState === "offline" || seatsState === "offline" ? (
        <div
          className="space-y-2 border border-[var(--accent-red)]/35 bg-[var(--accent-red-soft)] px-3 py-2 text-xs leading-relaxed text-white/80"
          role="alert"
          data-testid="match-offline"
        >
          <p>{errorMessage ?? t("offlineHint")}</p>
          <p className="text-[10px] text-white/50">{t("offlineDemo")}</p>
        </div>
      ) : null}

      {(listState === "error" || seatsState === "error") &&
      listState !== "offline" &&
      seatsState !== "offline" ? (
        <div
          className="space-y-1 border border-[var(--accent-red)]/35 bg-[var(--accent-red-soft)] px-3 py-2 text-xs leading-relaxed text-white/85"
          role="alert"
          data-testid="match-error"
        >
          <p>{t("errorDetail", { message: errorMessage ?? t("errorUnknown") })}</p>
          <p className="text-[10px] text-white/50">{t("errorDemo")}</p>
        </div>
      ) : null}

      {seatsState === "loading" ? (
        <p className="text-xs text-white/45" aria-live="polite">
          {t("seatsLoading")}
        </p>
      ) : null}

      {seatsState === "empty" ? (
        <p className="text-xs text-white/50" data-testid="seats-empty">
          {t("seatsEmpty")}
        </p>
      ) : null}

      {showRetry ? (
        <button
          type="button"
          className={retryClass}
          data-testid="match-retry"
          onClick={retry}
        >
          {t("retry")}
        </button>
      ) : null}

      {selected && listState === "ready" ? (
        <div className="space-y-1.5 border-l-2 border-[var(--accent-red)] bg-white/[0.03] py-2.5 pl-3 pr-2 text-xs leading-relaxed text-white/65">
          <p className="font-medium text-white/90">
            {t("vsLine", {
              home: selected.homeTeam,
              away: selected.awayTeam.replace(/^\[DEMO\]\s*/i, ""),
            })}
          </p>
          <p className="text-white/85">
            {formatMatchWhen(selected.startsAt, locale)}
          </p>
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
