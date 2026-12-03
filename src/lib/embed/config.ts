/**
 * Embed flags for hosting the viewer inside hcdinamo.by (iframe).
 * No Ticketpro URLs or club assets live here.
 */

export const EMBED_QUERY_FLAG = "embed";

/** Parse `NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS` (comma-separated absolute origins). */
export function parseEmbedAllowedOrigins(
  raw: string | undefined = process.env.NEXT_PUBLIC_EMBED_ALLOWED_ORIGINS,
): string[] {
  if (!raw?.trim()) {
    return [];
  }

  return raw
    .split(",")
    .map((part) => part.trim())
    .filter((part) => {
      try {
        const url = new URL(part);
        return url.protocol === "https:" || url.protocol === "http:";
      } catch {
        return false;
      }
    });
}

export function isEmbedModeEnabled(
  raw: string | undefined = process.env.NEXT_PUBLIC_EMBED_ENABLED,
): boolean {
  if (raw === undefined || raw === "") {
    return true;
  }
  return raw === "1" || raw.toLowerCase() === "true";
}

/** True when `?embed=1` / `?embed=true` (case-insensitive). */
export function isEmbedQueryValue(value: string | string[] | undefined): boolean {
  const raw = Array.isArray(value) ? value[0] : value;
  if (!raw) {
    return false;
  }
  const normalized = raw.trim().toLowerCase();
  return normalized === "1" || normalized === "true" || normalized === "yes";
}

/** CSP `frame-ancestors` from allowlist; empty allowlist → `'none'` (not embeddable). */
export function buildFrameAncestorsCsp(
  origins: string[] = parseEmbedAllowedOrigins(),
): string {
  if (origins.length === 0) {
    return "frame-ancestors 'none'";
  }
  return `frame-ancestors ${origins.join(" ")}`;
}
