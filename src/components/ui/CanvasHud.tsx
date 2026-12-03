"use client";

import { useTranslations } from "next-intl";
import type { ArenaAssetSource } from "@/lib/arena/probeOfficialAssets";
import type { QualityLevel } from "@/lib/graphics/quality";
import { QualityToggle } from "./QualityToggle";

type CanvasHudProps = {
  assetSource: ArenaAssetSource;
  quality: QualityLevel;
  onQualityChange: (level: QualityLevel) => void;
  reduceMotion: boolean;
  cameraMode: "overview" | "seat";
};

export function CanvasHud({
  assetSource,
  quality,
  onQualityChange,
  reduceMotion,
  cameraMode,
}: CanvasHudProps) {
  const t = useTranslations("hud");
  const tCamera = useTranslations("camera");

  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex flex-col gap-2 p-3 sm:flex-row sm:items-end sm:justify-between sm:p-4">
      <div className="flex max-w-[min(100%,22rem)] flex-col gap-1.5">
        <p className="border border-white/10 bg-black/50 px-2.5 py-1.5 text-[11px] leading-snug tracking-wide text-white/85 backdrop-blur-sm">
          {assetSource === "official" ? t("officialModel") : t("estimateGeometry")}
        </p>
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="border border-white/10 bg-black/40 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-white/55">
            {cameraMode === "seat" ? tCamera("seatMode") : tCamera("overview")}
          </span>
          {reduceMotion ? (
            <span className="border border-white/10 bg-black/40 px-2 py-1 text-[10px] uppercase tracking-[0.14em] text-[var(--ice-muted)]">
              {t("reducedMotion")}
            </span>
          ) : null}
        </div>
      </div>

      <QualityToggle value={quality} onChange={onQualityChange} compact />
    </div>
  );
}
