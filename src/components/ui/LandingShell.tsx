"use client";

import dynamic from "next/dynamic";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { ArenaCanvasLoading } from "./ArenaCanvasLoading";
import { BrandMark } from "./BrandMark";
import { LocaleSwitcher } from "./LocaleSwitcher";

const ArenaCanvas = dynamic(
  () =>
    import("@/components/scene/ArenaCanvas").then((mod) => mod.ArenaCanvas),
  {
    ssr: false,
    loading: () => <ArenaCanvasLoading />,
  },
);

/**
 * Overview / hero surface. Seat picking lives on `/select` (DSE-35).
 */
export function LandingShell() {
  const t = useTranslations();

  return (
    <div
      className="relative flex min-h-dvh flex-col"
      data-testid="landing-shell"
    >
      <a href="#arena-canvas" className="skip-link sr-only">
        {t("shell.skipToArena")}
      </a>

      <header className="absolute inset-x-0 top-0 z-20 flex items-start justify-between gap-4 bg-gradient-to-b from-[#040b18]/80 via-[#040b18]/35 to-transparent px-4 pb-16 pt-4 sm:px-6 sm:pt-5">
        <div className="flex min-w-0 items-center gap-3">
          <BrandMark />
          <div className="min-w-0 space-y-0.5">
            <p className="truncate font-display text-2xl tracking-[0.04em] text-white sm:text-3xl">
              {t("brand.name")}
            </p>
            <p className="truncate text-xs uppercase tracking-[0.16em] text-[var(--ice-muted)]">
              {t("brand.product")}
            </p>
          </div>
        </div>
        <LocaleSwitcher />
      </header>

      <main
        id="arena-canvas"
        data-testid="arena-canvas"
        tabIndex={-1}
        className="relative min-h-dvh flex-1 outline-none"
        aria-label={t("shell.canvasLabel")}
      >
        <ArenaCanvas />

        <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#040b18] via-[#040b18]/75 to-transparent px-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] pt-24 sm:px-6">
          <div className="pointer-events-auto mx-auto flex max-w-xl flex-col gap-3">
            <p className="text-[11px] uppercase tracking-[0.16em] text-white/45">
              {t("shell.heroCaption")}
            </p>
            <p className="max-w-md text-sm leading-relaxed text-white/70">
              {t("landing.lead")}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/select"
                className="inline-flex min-h-11 items-center justify-center border border-[var(--accent-red)] bg-[var(--accent-red-soft)] px-4 text-xs uppercase tracking-[0.14em] text-white transition hover:bg-[var(--accent-red)]/35 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
                data-testid="start-seat-select"
              >
                {t("landing.ctaSelect")}
              </Link>
              <p className="text-[11px] leading-relaxed text-white/40">
                {t("shell.mockBanner")}
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
