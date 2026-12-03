"use client";

import { useTranslations } from "next-intl";

export type SeatFlowStep = "match" | "section" | "row" | "seat";

const STEPS: SeatFlowStep[] = ["match", "section", "row", "seat"];

type SeatFlowStepperProps = {
  active: SeatFlowStep;
};

export function SeatFlowStepper({ active }: SeatFlowStepperProps) {
  const t = useTranslations("seatFlow");
  const activeIndex = STEPS.indexOf(active);

  return (
    <ol
      className="flex flex-wrap items-center gap-2"
      data-testid="seat-flow-stepper"
      aria-label={t("stepsLabel")}
    >
      {STEPS.map((step, index) => {
        const done = index < activeIndex;
        const current = index === activeIndex;
        return (
          <li key={step} className="flex items-center gap-2">
            {index > 0 ? (
              <span className="hidden h-px w-4 bg-white/20 sm:block" aria-hidden />
            ) : null}
            <span
              className={[
                "inline-flex items-center gap-1.5 border px-2 py-1 text-[10px] uppercase tracking-[0.14em]",
                current
                  ? "border-[var(--accent-red)] bg-[var(--accent-red-soft)] text-white"
                  : done
                    ? "border-white/25 bg-white/[0.04] text-white/75"
                    : "border-white/10 bg-transparent text-white/40",
              ].join(" ")}
              aria-current={current ? "step" : undefined}
              data-testid={`seat-flow-step-${step}`}
              data-active={current ? "true" : "false"}
            >
              <span className="tabular-nums text-white/55">{index + 1}</span>
              {t(`step.${step}`)}
            </span>
          </li>
        );
      })}
    </ol>
  );
}

export function resolveSeatFlowStep(input: {
  matchId: string | null;
  filterSection: string | null;
  filterRow: string | null;
  selectedSeatId: string | null;
}): SeatFlowStep {
  if (!input.matchId) {
    return "match";
  }
  if (!input.filterSection) {
    return "section";
  }
  if (!input.filterRow) {
    return "row";
  }
  if (!input.selectedSeatId) {
    return "seat";
  }
  return "seat";
}
