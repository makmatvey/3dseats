"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { SelectionSummary } from "@/components/booking/SelectionSummary";
import { BrandMark } from "./BrandMark";
import { LocaleSwitcher } from "./LocaleSwitcher";
import { MatchSelect } from "./MatchSelect";
import { SeatPanel } from "./SeatPanel";
import { ShellNav } from "./ShellNav";

/**
 * Dedicated seat-selection chrome. Reuses existing panels without rewriting them;
 * DSE-35 can deepen the flow here later.
 */
export function SeatFlowShell() {
  const t = useTranslations();

  return (
    <div className="relative min-h-dvh overflow-hidden">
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

      <div className="relative mx-auto flex w-full max-w-5xl flex-col gap-6 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
        <header className="dinamo-fade-up flex flex-col gap-4 border-b border-white/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <BrandMark />
            <div className="min-w-0 space-y-1">
              <p className="truncate font-display text-2xl tracking-[0.04em] text-white sm:text-3xl">
                {t("brand.name")}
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

        <section
          id="seat-flow"
          className="dinamo-fade-up dinamo-fade-up-delay-2 grid gap-6 lg:grid-cols-[1.05fr_0.95fr]"
          aria-label={t("shell.panelLabel")}
        >
          <div className="relative min-h-[14rem] overflow-hidden border border-white/10 bg-[var(--surface-glass)] p-5 sm:p-6">
            <p className="font-display text-3xl tracking-[0.03em] text-white sm:text-4xl">
              {t("nav.seatsHero")}
            </p>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-white/65">
              {t("nav.seatsLead")}
            </p>
            <div className="mt-6 flex flex-wrap gap-2">
              <Link
                href="/"
                className="inline-flex min-h-11 items-center border border-white/20 bg-[var(--dinamo-blue)]/80 px-4 text-[11px] uppercase tracking-[0.14em] text-white transition hover:bg-[var(--dinamo-blue)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-red)]"
              >
                {t("nav.toOverview")}
              </Link>
            </div>
            <p className="mt-8 text-[11px] leading-relaxed text-white/40">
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
      </div>
    </div>
  );
}
