import type { MetadataRoute } from "next";
import { NAV, SITE } from "@/lib/constants";
import { getActivities, getArticles, getPrograms } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [{ items: articles }, programs, activities] = await Promise.all([getArticles({ perPage: 1000 }), getPrograms(undefined, 1000), getActivities({ limit: 1000 })]);
  const url = (p: string, d?: string) => ({ url: new URL(p, SITE.url).href, ...(d && { lastModified: new Date(d) }) });
  return [
    ...[...NAV.map(([p]) => p), "/anggota"].map((p) => url(p)),
    ...articles.map((a) => url(`/berita/${a.slug}`, a.updated_at)),
    ...programs.map((p) => url(`/program/${p.slug}`, p.updated_at)),
    ...activities.map((a) => url(`/kegiatan/${a.id}`, a.updated_at)),
  ];
}
