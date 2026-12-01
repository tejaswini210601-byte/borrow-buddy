/**
 * One place to get the site's absolute URL.
 *
 * Reads NEXT_PUBLIC_SITE_URL first (set in .env.local locally, in Vercel's
 * environment variables in production). Falls back to the Vercel preview
 * URL that Vercel sets automatically on preview deploys, then to localhost
 * for a developer who hasn't filled in .env.local yet.
 *
 * Used by metadata, robots.ts and sitemap.ts so every absolute URL on the
 * site points at the right place.
 */
export function getSiteUrl(): string {
  const configured = process.env.NEXT_PUBLIC_SITE_URL;
  if (configured && configured.startsWith("http")) {
    return configured.replace(/\/$/, "");
  }
  const vercel = process.env.NEXT_PUBLIC_VERCEL_URL ?? process.env.VERCEL_URL;
  if (vercel) return `https://${vercel.replace(/\/$/, "")}`;
  return "http://localhost:3000";
}
