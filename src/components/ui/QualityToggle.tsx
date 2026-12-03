"use client";

import { useTranslations } from "next-intl";
import type { QualityLevel } from "@/lib/graphics/quality";

const LEVELS: QualityLevel[] = ["low", "medium", "high"];

type QualityToggleProps = {
  value: QualityLevel;
  onChange: (level: QualityLevel) => void;
  compact?: boolean;
};

export function QualityToggle({
  value,
  onChange,
  compact = false,
}: QualityToggleProps) {
  const t = useTranslations("quality");

  return (
    <div
      className={[
        "pointer-events-auto inline-flex items-center gap-1 border border-white/15 bg-black/50 backdrop-blur-sm",
        compact ? "p-0.5" : "p-1",
      ].join(" ")}
      role="group"
      aria-label={t("label")}
    >
      <span
        className={[
          "hidden uppercase tracking-[0.14em] text-white/45 sm:inline",
          compact ? "px-1.5 text-[9px]" : "px-2 text-[10px]",
        ].join(" ")}
      >
        {t("label")}
      </span>
      {LEVELS.map((level) => {
        const active = level === value;
        return (
          <button
            key={level}
            type="button"
            className={[
              "uppercase tracking-[0.12em] transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[var(--accent-red)]",
              compact ? "min-h-8 px-2 text-[10px]" : "min-h-9 px-2.5 text-[11px]",
              active
                ? "bg-[var(--dinamo-blue)] text-white"
                : "text-white/55 hover:bg-white/[0.06] hover:text-white",
            ].join(" ")}
            aria-pressed={active}
            onClick={() => onChange(level)}
          >
            {t(level)}
          </button>
        );
      })}
    </div>
  );
}
