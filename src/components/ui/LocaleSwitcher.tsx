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
    <div className="flex items-center gap-2" aria-label={t("label")}>
      {routing.locales.map((code) => {
        const active = code === locale;
        return (
          <button
            key={code}
            type="button"
            className={
              active
                ? "border-b-2 border-[var(--accent-red)] px-1 text-sm font-semibold text-white"
                : "px-1 text-sm text-white/55 transition hover:text-white"
            }
            onClick={() => router.replace(pathname, { locale: code })}
          >
            {LABELS[code]}
          </button>
        );
      })}
    </div>
  );
}
