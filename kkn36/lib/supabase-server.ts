import "server-only";
import { createServerClient } from "@supabase/ssr";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { SUPABASE_URL, SUPABASE_KEY, isConfigured } from "./supabase";

export async function serverClient() {
  const store = await cookies();
  return createServerClient(SUPABASE_URL, SUPABASE_KEY, {
    cookies: {
      getAll: () => store.getAll(),
      setAll: (list) => {
        try {
          list.forEach(({ name, value, options }) => store.set(name, value, options));
        } catch {
          // Server Component tidak boleh menulis cookie; proxy.ts yang menyegarkan sesi.
        }
      },
    },
  });
}

/** Wajib dipanggil di setiap halaman dan aksi admin. */
export async function requireAdmin() {
  if (!isConfigured) redirect("/admin/login");
  const db = await serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/admin/login");
  const { data } = await db.from("profiles").select("role").eq("id", user.id).maybeSingle();
  if (data?.role !== "admin") redirect("/admin/login?error=forbidden");
  return { db, user };
}
