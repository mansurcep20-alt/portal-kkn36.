import Link from "next/link";
import { notFound } from "next/navigation";
import { Pencil, Plus } from "lucide-react";
import { remove } from "../../actions";
import { DeleteButton } from "@/components/admin/delete-button";
import { ResourceForm } from "@/components/admin/resource-form";
import { Toast } from "@/components/admin/toast";
import { Empty } from "@/components/ui";
import { findResource } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase-server";

export default async function Page({ params, searchParams }: { params: Promise<{ resource: string }>; searchParams: Promise<{ pesan?: string; halaman?: string }> }) {
  const { resource: key } = await params;
  const resource = findResource(key);
  if (!resource) notFound();
  const { db } = await requireAdmin();
  const { pesan, halaman } = await searchParams;

  if (resource.single) {
    const { data, error } = await db.from(resource.table).select("*").eq("id", 1).maybeSingle();
    if (error) throw new Error(error.message);
    return (
      <div className="max-w-3xl">
        <h1 className="mb-6 text-2xl font-bold">{resource.title}</h1>
        <ResourceForm resourceKey={key} id="1" fields={resource.fields} row={data ?? {}} relations={{}} />
        <Toast code={pesan} />
      </div>
    );
  }

  const page = Math.max(1, Math.trunc(Number(halaman)) || 1);
  const size = 20;
  const [column, ascending] = resource.order;
  const { data, count, error } = await db.from(resource.table).select("*", { count: "exact" }).order(column, { ascending }).range((page - 1) * size, page * size - 1);
  if (error && error.code !== "PGRST103") throw new Error(error.message);
  const rows = (data ?? []) as Record<string, unknown>[];
  return (
    <>
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-2xl font-bold">{resource.title}</h1>
        <Link href={`/admin/${key}/baru`} className="btn-primary"><Plus className="size-4" />Tambah</Link>
      </div>
      {rows.length ? (
        <ul className="divide-y divide-line bg-white">
          {rows.map((r) => {
            const id = String(r.id);
            const label = String(r[resource.titleField]);
            return (
              <li key={id} className="flex flex-wrap items-center justify-between gap-3 p-4">
                <div className="min-w-0">
                  <p className="truncate font-semibold">{label}</p>
                  <p className="text-sm text-muted">{String(r[resource.subtitle!] ?? "")}{"is_published" in r && (r.is_published ? " · Terbit" : " · Draf")}</p>
                </div>
                <div className="flex gap-1">
                  <Link href={`/admin/${key}/${id}`} className="btn !px-3 !py-2 text-emerald hover:bg-mist"><Pencil className="size-4" />Edit</Link>
                  <DeleteButton action={remove.bind(null, key, id)} label={label} />
                </div>
              </li>
            );
          })}
        </ul>
      ) : <Empty>Belum ada data. Klik Tambah untuk membuat yang pertama.</Empty>}
      <div className="mt-5 flex gap-3 text-sm">
        {page > 1 && <Link href={`/admin/${key}?halaman=${page - 1}`} className="btn-outline">Sebelumnya</Link>}
        {page * size < (count ?? 0) && <Link href={`/admin/${key}?halaman=${page + 1}`} className="btn-outline">Berikutnya</Link>}
      </div>
      <Toast code={pesan} />
    </>
  );
}
