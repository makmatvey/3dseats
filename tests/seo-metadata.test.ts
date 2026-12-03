import { describe, expect, it } from "vitest";
import { resolveMetadataBase, resolveSiteOrigin } from "@/lib/seo/siteUrl";

describe("seo site origin", () => {
  it("prefers NEXT_PUBLIC_SITE_URL origin", () => {
    expect(
      resolveSiteOrigin({
        NEXT_PUBLIC_SITE_URL: "https://preview.example/ru",
      }),
    ).toBe("https://preview.example");
  });

  it("uses https VERCEL_URL when site URL is unset", () => {
    expect(
      resolveSiteOrigin({
        VERCEL_URL: "3dseats-git-main.vercel.app",
      }),
    ).toBe("https://3dseats-git-main.vercel.app");
  });

  it("falls back to localhost for local metadataBase", () => {
    expect(resolveSiteOrigin({})).toBe("http://localhost:3000");
    expect(resolveMetadataBase({}).href).toBe("http://localhost:3000/");
  });
});
