/**
 * Absolute site origin for metadataBase / Open Graph.
 * Prefer explicit public URL; fall back to Vercel preview host; then local dev.
 */
export type SiteUrlEnv = {
  NEXT_PUBLIC_SITE_URL?: string;
  VERCEL_URL?: string;
};

export function resolveSiteOrigin(
  env: SiteUrlEnv = process.env as SiteUrlEnv,
): string {
  const explicit = env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    try {
      const url = new URL(explicit);
      return url.origin;
    } catch {
      // fall through
    }
  }

  const vercel = env.VERCEL_URL?.trim();
  if (vercel) {
    const host = vercel.replace(/^https?:\/\//i, "");
    return `https://${host}`;
  }

  return "http://localhost:3000";
}

export function resolveMetadataBase(
  env: SiteUrlEnv = process.env as SiteUrlEnv,
): URL {
  return new URL(resolveSiteOrigin(env));
}
