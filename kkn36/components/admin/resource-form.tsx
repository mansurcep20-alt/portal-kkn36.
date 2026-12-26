"use client";
import { useActionState, useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { save } from "@/app/admin/actions";
import type { Field } from "@/lib/resources";
import { SUPABASE_KEY, SUPABASE_URL } from "@/lib/supabase";

type Option = { id: string; label: string };
const ACCEPT: Record<string, string> = { image: "image/jpeg,image/png,image/webp", file: "application/pdf", media: "image/jpeg,image/png,image/webp,video/mp4" };

/** Unggah langsung dari browser ke Supabase Storage (dijaga RLS), tanpa melewati batas ukuran server. */
function Upload({ field, initial, onBusy }: { field: Field; initial: string; onBusy: (b: boolean) => void }) {
  const [url, setUrl] = useState(initial);
  const [status, setStatus] = useState("");
  async function pick(file?: File) {
    if (!file) return;
    if (file.size > 20 * 1024 * 1024) return setStatus("Ukuran berkas maksimal 20 MB.");
    onBusy(true); setStatus("Mengunggah…");
    try {
      const db = createBrowserClient(SUPABASE_URL, SUPABASE_KEY);
      const path = `${new Date().getFullYear()}/${crypto.randomUUID()}.${file.name.split(".").pop()?.toLowerCase()}`;
      const { error } = await db.storage.from("media").upload(path, file, { contentType: file.type });
      if (error) throw error;
      setUrl(db.storage.from("media").getPublicUrl(path).data.publicUrl);
      setStatus("Berkas terunggah. Klik Simpan untuk menerapkan.");
    } catch (e) {
      setStatus(`Gagal mengunggah: ${e instanceof Error ? e.message : "coba lagi"}`);
    } finally { onBusy(false); }
  }
  return (
    <div className="space-y-2">
      <input type="file" accept={ACCEPT[field.type]} onChange={(e) => pick(e.target.files?.[0])} aria-label={`Unggah ${field.label}`} className="block text-sm" />
      <input id={field.name} name={field.name} value={url} onChange={(e) => setUrl(e.target.value)} placeholder="atau tempel tautan https://" className="field" />
      {url && <a href={/^https?:\/\//i.test(url) ? url : undefined} target="_blank" rel="noreferrer" className="text-sm font-semibold text-emerald underline">Lihat berkas</a>}
      <p role="status" className="text-sm text-muted">{status}</p>
    </div>
  );
}

export function ResourceForm({ resourceKey, id, fields, row, relations }: { resourceKey: string; id: string | null; fields: Field[]; row: Record<string, unknown>; relations: Record<string, Option[]> }) {
  const [state, action, pending] = useActionState(save.bind(null, resourceKey, id), {});
  const [busy, setBusy] = useState(0);
  const onBusy = (b: boolean) => setBusy((n) => n + (b ? 1 : -1));
  const today = new Date().toLocaleDateString("en-CA", { timeZone: "Asia/Jakarta" });
  const initial = (f: Field) => state.values?.[f.name] ?? String(row[f.name] ?? (f.type === "date" ? today : f.name === "sort_order" ? 100 : ""));
  return (
    <form action={action} className="space-y-5 bg-white p-6 sm:p-8">
      {fields.map((f) => {
        const props = { id: f.name, name: f.name, required: f.required, defaultValue: initial(f), className: "field" };
        if (f.type === "checkbox") {
          const checked = state.values ? state.values[f.name] === "on" : Boolean(row[f.name]);
          return <label key={f.name} className="flex items-center gap-3 text-sm font-semibold"><input type="checkbox" name={f.name} defaultChecked={checked} className="size-4 accent-emerald" />{f.label}</label>;
        }
        return (
          <div key={f.name}>
            <label htmlFor={f.name} className="label">{f.label}{f.required && " *"}</label>
            {f.type === "textarea" ? <textarea {...props} rows={f.name === "content" ? 14 : 4} />
              : f.type === "select" ? <select {...props}><option value="">Pilih…</option>{f.options!.map((o) => <option key={o}>{o}</option>)}</select>
              : f.type === "relation" ? <select {...props}><option value="">Tidak ada</option>{relations[f.name]?.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select>
              : f.type === "image" || f.type === "file" || f.type === "media" ? <Upload field={f} initial={initial(f)} onBusy={onBusy} />
              : <input {...props} type={f.type} />}
            {f.help && <p className="mt-1 text-xs text-muted">{f.help}</p>}
          </div>
        );
      })}
      {state.error && <p role="alert" className="bg-red-50 p-3 text-sm text-red-800">{state.error}</p>}
      <button disabled={pending || busy > 0} className="btn-primary">{pending ? "Menyimpan…" : busy ? "Menunggu unggahan…" : "Simpan"}</button>
    </form>
  );
}
