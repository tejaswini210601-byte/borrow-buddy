import type { MetadataRoute } from "next";
import { getItems } from "@/lib/items";
import { getSiteUrl } from "@/lib/site-url";

/**
 * sitemap.xml, generated from this file.
 *
 * Lists every public URL so search engines can discover them: the
 * marketing pages, the explore page, and one URL per visible listing.
 * Members-only pages are intentionally left out — see robots.ts.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const site = getSiteUrl();
  const now = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    { url: `${site}/`, lastModified: now, changeFrequency: "daily", priority: 1 },
    { url: `${site}/explore`, lastModified: now, changeFrequency: "hourly", priority: 0.9 },
    { url: `${site}/about`, lastModified: now, changeFrequency: "monthly", priority: 0.6 },
    { url: `${site}/contact`, lastModified: now, changeFrequency: "monthly", priority: 0.4 },
  ];

  // Add one entry per listing. If the database is unreachable (no Supabase
  // keys set yet), fall back to just the static routes so the build never
  // breaks.
  let items: Awaited<ReturnType<typeof getItems>> = [];
  try {
    items = await getItems();
  } catch {
    items = [];
  }

  const itemRoutes: MetadataRoute.Sitemap = items.map((item) => ({
    url: `${site}/items/${item.id}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: 0.7,
  }));

  return [...staticRoutes, ...itemRoutes];
}
