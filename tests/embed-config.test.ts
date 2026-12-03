import { describe, expect, it } from "vitest";
import {
  buildFrameAncestorsCsp,
  isEmbedModeEnabled,
  isEmbedQueryValue,
  parseEmbedAllowedOrigins,
} from "@/lib/embed";

describe("embed config", () => {
  it("parses allowlist origins and rejects junk", () => {
    expect(
      parseEmbedAllowedOrigins(
        "https://hcdinamo.by, https://www.hcdinamo.by, not-a-url, ftp://bad",
      ),
    ).toEqual(["https://hcdinamo.by", "https://www.hcdinamo.by"]);
    expect(parseEmbedAllowedOrigins("")).toEqual([]);
    expect(parseEmbedAllowedOrigins(undefined)).toEqual([]);
  });

  it("builds frame-ancestors CSP", () => {
    expect(buildFrameAncestorsCsp([])).toBe("frame-ancestors 'none'");
    expect(
      buildFrameAncestorsCsp([
        "https://hcdinamo.by",
        "https://www.hcdinamo.by",
      ]),
    ).toBe(
      "frame-ancestors https://hcdinamo.by https://www.hcdinamo.by",
    );
  });

  it("detects embed query values", () => {
    expect(isEmbedQueryValue("1")).toBe(true);
    expect(isEmbedQueryValue("true")).toBe(true);
    expect(isEmbedQueryValue(["YES"])).toBe(true);
    expect(isEmbedQueryValue("0")).toBe(false);
    expect(isEmbedQueryValue(undefined)).toBe(false);
  });

  it("treats missing EMBED_ENABLED as on", () => {
    expect(isEmbedModeEnabled(undefined)).toBe(true);
    expect(isEmbedModeEnabled("")).toBe(true);
    expect(isEmbedModeEnabled("false")).toBe(false);
    expect(isEmbedModeEnabled("0")).toBe(false);
    expect(isEmbedModeEnabled("true")).toBe(true);
  });
});
