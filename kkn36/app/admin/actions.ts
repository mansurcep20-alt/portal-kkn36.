"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { findResource } from "@/lib/resources";
import { requireAdmin, serverClient } from "@/lib/supabase-server";
import { isConfigured } from "@/lib/supabase";
import { slugify } from "@/lib/format";

export type State = { error?: string; values?: Record<string, string> };

export async function login(_: State, form: FormData): Promise<State> {
  if (!isConfigured) return { error: "Supabase belum dikonfigurasi. Isi variabel lingkungan terlebih dahulu." };
  const db = await serverClient();
  const email = String(form.get("email"));
  const { error } = await db.auth.signInWithPassword({ email, password: String(form.get("password")) });
  if (error) return { error: "Email atau kata sandi salah.", values: { email } };
  redirect("/admin");
}

export async function logout() {
  const db = await serverClient();
  await db.auth.signOut();
  redirect("/admin/login");
}

export async function save(key: string, id: string | null, _: State, form: FormData): Promise<State> {
  const resource = findResource(key);
  if (!resource) return { error: "Modul tidak dikenal." };
  const { db } = await requireAdmin();
  const row: Record<string, unknown> = {};
  const values: Record<string, string> = {};
  let problem = "";
  for (const field of resource.fields) {
    const raw = String(form.get(field.name) ?? "").trim();
    values[field.name] = raw;
    if (field.type === "checkbox") { row[field.name] = raw === "on"; continue; }
    if (!raw) {
      if (field.required) problem ||= `${field.label} wajib diisi.`;
      row[field.name] = null;
      continue;
    }
    if (["url", "image", "file", "media"].includes(field.type) && !/^https?:\/\//i.test(raw)) problem ||= `${field.label} harus berupa tautan http(s).`;
    if (field.type === "number" && !Number.isInteger(Number(raw))) problem ||= `${field.label} harus angka bulat.`;
    row[field.name] = field.type === "number" ? Number(raw) : raw;
  }
  if (problem) return { error: problem, values };
  // Slug dibuat sekali saat data baru, supaya tautan lama tidak rusak ketika judul diedit.
  if (resource.slugFrom && !id) row.slug = `${slugify(String(row[resource.slugFrom]))}-${Math.random().toString(36).slice(2, 6)}`;

  const query = resource.single
    ? db.from(resource.table).upsert({ ...row, id: 1 }).select("id")
    : id
      ? db.from(resource.table).update(row).eq("id", id).select("id")
      : db.from(resource.table).insert(row).select("id");
  const { data, error } = await query;
  if (error || !data?.length) return { error: `Gagal menyimpan: ${error?.message ?? "data tidak ditemukan atau akses ditolak."}`, values };
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?pesan=tersimpan`);
}

export async function remove(key: string, id: string) {
  const resource = findResource(key);
  if (!resource || resource.single) redirect("/admin");
  const { db } = await requireAdmin();
  const { data, error } = await db.from(resource.table).delete().eq("id", id).select("id");
  revalidatePath("/", "layout");
  redirect(`/admin/${key}?pesan=${error || !data?.length ? "gagal" : "terhapus"}`);
}
