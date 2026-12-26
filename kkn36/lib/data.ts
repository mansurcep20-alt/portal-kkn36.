import "server-only";
import { cache } from "react";
import { publicClient } from "./supabase";
import type { Activity, Article, Media, Member, Program, Settings, Village } from "./types";

function unwrap<T>(res: { data: unknown; error: { message: string } | null }, fallback: T): T {
  if (res.error) throw new Error(res.error.message);
  return (res.data as T) ?? fallback;
}

export const getSettings = cache(async (): Promise<Settings> => {
  const db = publicClient();
  return db ? unwrap(await db.from("site_settings").select("*").eq("id", 1).maybeSingle(), {}) : {};
});
export async function getVillage(): Promise<Village> {
  const db = publicClient();
  return db ? unwrap(await db.from("village_profiles").select("*").eq("id", 1).maybeSingle(), {}) : {};
}
export async function getMembers(): Promise<Member[]> {
  const db = publicClient();
  return db ? unwrap(await db.from("members").select("*").order("sort_order").order("name"), []) : [];
}
export async function getPrograms(category?: string, limit = 100): Promise<Program[]> {
  const db = publicClient();
  if (!db) return [];
  let q = db.from("programs").select("*").order("created_at", { ascending: false }).limit(limit);
  if (category) q = q.eq("category", category);
  return unwrap(await q, []);
}
export async function getProgram(slug: string): Promise<Program | null> {
  const db = publicClient();
  return db ? unwrap(await db.from("programs").select("*, members(name)").eq("slug", slug).maybeSingle(), null) : null;
}
export async function getActivities(opts: { programId?: string; limit?: number } = {}): Promise<Activity[]> {
  const db = publicClient();
  if (!db) return [];
  let q = db.from("activities").select("*").order("activity_date", { ascending: false }).limit(opts.limit ?? 200);
  if (opts.programId) q = q.eq("program_id", opts.programId);
  return unwrap(await q, []);
}
export async function getActivity(id: string): Promise<Activity | null> {
  const db = publicClient();
  if (!db || !/^[0-9a-f-]{36}$/i.test(id)) return null;
  return unwrap(await db.from("activities").select("*").eq("id", id).maybeSingle(), null);
}
export async function getArticles({ q = "", category = "", page = 1, perPage = 9 } = {}): Promise<{ items: Article[]; total: number }> {
  const db = publicClient();
  if (!db) return { items: [], total: 0 };
  let query = db.from("articles").select("*", { count: "exact" }).eq("is_published", true);
  const term = q.replace(/[%_,()"\\*]/g, " ").trim();
  if (term) query = query.or(`title.ilike.%${term}%,excerpt.ilike.%${term}%,content.ilike.%${term}%`);
  if (category) query = query.eq("category", category);
  const from = (page - 1) * perPage;
  const res = await query.order("published_at", { ascending: false }).range(from, from + perPage - 1);
  if (res.error?.code === "PGRST103") return { items: [], total: 0 }; // halaman di luar jangkauan
  return { items: unwrap<Article[]>(res, []), total: res.count ?? 0 };
}
export async function getArticle(slug: string): Promise<Article | null> {
  const db = publicClient();
  return db ? unwrap(await db.from("articles").select("*").eq("slug", slug).eq("is_published", true).maybeSingle(), null) : null;
}
export async function getGallery(opts: { programId?: string; activityId?: string; category?: string; limit?: number } = {}): Promise<Media[]> {
  const db = publicClient();
  if (!db) return [];
  let q = db.from("galleries").select("*").order("created_at", { ascending: false }).limit(opts.limit ?? 200);
  if (opts.programId) q = q.eq("program_id", opts.programId);
  if (opts.activityId) q = q.eq("activity_id", opts.activityId);
  if (opts.category) q = q.eq("category", opts.category);
  return unwrap(await q, []);
}
export async function getStats(): Promise<{ label: string; value: number }[]> {
  const db = publicClient();
  if (!db) return [];
  const tables = [["members", "Anggota"], ["programs", "Program Kerja"], ["activities", "Kegiatan"], ["articles", "Artikel"], ["galleries", "Dokumentasi"]];
  const counts = await Promise.all(tables.map(async ([table, label]) => {
    let q = db.from(table).select("id", { count: "exact", head: true });
    if (table === "articles") q = q.eq("is_published", true);
    const { count, error } = await q;
    if (error) throw new Error(error.message);
    return { label, value: count ?? 0 };
  }));
  const extra = unwrap<{ label: string; value: number }[]>(await db.from("statistics").select("label,value").order("sort_order"), []);
  return [...counts, ...extra];
}
