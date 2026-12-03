"use client";

import { useLocale, useTranslations } from "next-intl";
import { usePathname, useRouter } from "@/i18n/navigation";
import { routing, type AppLocale } from "@/i18n/routing";

const LABELS: Record<AppLocale, string> = {
  ru: "RU",
  be: "BE",
  en: "EN",
};

export function LocaleSwitcher() {
  const t = useTranslations("locale");
  const locale = useLocale();
  const pathname = usePathname();
  const router = useRouter();

  return (
    <div
      className="inline-flex items-center gap-1 border border-white/10 bg-[var(--field)]/80 p-1"
      aria-label={t("label")}
      role="group"
    >
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            className={
              active
                ? "bg-[var(--accent-red)] px-2.5 py-1 text-xs font-semibold tracking-wide text-white transition"
                : "px-2.5 py-1 text-xs tracking-wide text-white/55 transition hover:text-white"
            }
            aria-pressed={active}
            onClick={() => router.replace(pathname, { locale: code })}
          >
            {LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
