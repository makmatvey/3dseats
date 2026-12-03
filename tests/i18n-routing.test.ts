import { readFileSync } from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";
import { routing, type AppLocale } from "@/i18n/routing";

type MessageTree = { [key: string]: string | MessageTree };

function flattenKeys(tree: MessageTree, prefix = ""): string[] {
  return Object.entries(tree).flatMap(([key, value]) => {
    const next = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "string") {
      return [next];
    }
    return flattenKeys(value, next);
  });
}

function loadMessages(locale: AppLocale): MessageTree {
  const file = path.resolve(
    process.cwd(),
    "src/i18n/messages",
    `${locale}.json`,
  );
  return JSON.parse(readFileSync(file, "utf8")) as MessageTree;
}

describe("i18n routing + message catalogs", () => {
  it("declares ru/be/en with ru default and always-prefixed locales", () => {
    expect(routing.locales).toEqual(["ru", "be", "en"]);
    expect(routing.defaultLocale).toBe("ru");
    expect(routing.localePrefix).toBe("always");
  });

  it("keeps the same message key set across locales", () => {
    const catalogs = routing.locales.map((locale) => ({
      locale,
      keys: flattenKeys(loadMessages(locale)).sort(),
    }));

    const baseline = catalogs[0]!;
    expect(baseline.keys.length).toBeGreaterThan(10);

    for (const catalog of catalogs.slice(1)) {
      expect(catalog.keys).toEqual(baseline.keys);
    }
  });

  it("covers core shell and seat panel keys", () => {
    const required = [
      "meta.title",
      "meta.description",
      "meta.siteName",
      "meta.embedTitle",
      "meta.embedDescription",
      "meta.seatsTitle",
      "meta.seatsDescription",
      "brand.name",
      "shell.estimateBanner",
      "shell.mockBanner",
      "shell.embedDemoBadge",
      "nav.overview",
      "nav.seats",
      "hud.estimateGeometry",
      "quality.label",
      "match.label",
      "seat.title",
      "seat.none",
      "seat.selected",
      "seat.price",
      "seat.clear",
      "seat.viewFromSeat",
      "camera.overview",
      "camera.seatMode",
      "locale.label",
    ];

    for (const locale of routing.locales) {
      const keys = new Set(flattenKeys(loadMessages(locale)));
      for (const key of required) {
        expect(keys.has(key), `${locale} missing ${key}`).toBe(true);
      }
    }
  });
});
