import Link from "next/link";
import { notFound } from "next/navigation";
import { ResourceForm } from "@/components/admin/resource-form";
import { findResource } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase-server";

export default async function Page({ params }: { params: Promise<{ resource: string; id: string }> }) {
  const { resource: key, id } = await params;
  const resource = findResource(key);
  if (!resource || resource.single) notFound();
  const { db } = await requireAdmin();
  const isNew = id === "baru";
  let row: Record<string, unknown> = {};
  if (!isNew) {
    const { data } = await db.from(resource.table).select("*").eq("id", id).maybeSingle();
    if (!data) notFound();
    row = data;
  }
  const relations = Object.fromEntries(await Promise.all(resource.fields.filter((f) => f.relation).map(async (f) => {
    const { data } = await db.from(f.relation!.table).select(`id, ${f.relation!.label}`).order(f.relation!.label);
    return [f.name, ((data ?? []) as unknown as Record<string, string>[]).map((o) => ({ id: o.id, label: o[f.relation!.label] }))];
  })));
  return (
    <div className="max-w-3xl">
      <Link href={`/admin/${key}`} className="text-sm font-semibold text-emerald">← Kembali</Link>
      <h1 className="mb-6 mt-2 text-2xl font-bold">{isNew ? "Tambah" : "Edit"} {resource.title}</h1>
      <ResourceForm resourceKey={key} id={isNew ? null : id} fields={resource.fields} row={row} relations={relations} />
    </div>
  );
}
