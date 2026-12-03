import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";
import { routing, type AppLocale } from "@/i18n/routing";
import { resolveMetadataBase } from "./siteUrl";

const OG_LOCALE: Record<AppLocale, string> = {
  ru: "ru_RU",
  be: "be_BY",
  en: "en_US",
};

function asAppLocale(locale: string): AppLocale {
  if ((routing.locales as readonly string[]).includes(locale)) {
    return locale as AppLocale;
  }
  return routing.defaultLocale;
}

export type BuildAppMetadataOptions = {
  locale: string;
  /** Path after locale, e.g. ``, `/embed`, or `/seats`. */
  path?: "" | "/embed" | "/seats";
  /** Message keys under `meta` for title/description. */
  titleKey?: "title" | "embedTitle" | "seatsTitle";
  descriptionKey?: "description" | "embedDescription" | "seatsDescription";
  robots?: Metadata["robots"];
};

/**
 * Locale-aware title/description + basic Open Graph / Twitter / hreflang.
 * No club OG image is bundled (avoid unofficial branding).
 */
export async function buildAppMetadata({
  locale: localeRaw,
  path = "",
  titleKey = "title",
  descriptionKey = "description",
  robots,
}: BuildAppMetadataOptions): Promise<Metadata> {
  const locale = asAppLocale(localeRaw);
  const t = await getTranslations({ locale, namespace: "meta" });
  const title = t(titleKey);
  const description = t(descriptionKey);
  const siteName = t("siteName");
  const pathname = `/${locale}${path}`;
  const languages = Object.fromEntries(
    routing.locales.map((item) => [item, `/${item}${path}`]),
  );
  const alternateLocale = routing.locales
    .filter((item) => item !== locale)
    .map((item) => OG_LOCALE[item]);

  return {
    metadataBase: resolveMetadataBase(),
    title,
    description,
    applicationName: siteName,
    robots,
    alternates: {
      canonical: pathname,
      languages: {
        ...languages,
        "x-default": `/${routing.defaultLocale}${path}`,
      },
    },
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale,
      url: pathname,
      siteName,
      title,
      description,
    },
    twitter: {
      card: "summary",
      title,
      description,
    },
  };
}
