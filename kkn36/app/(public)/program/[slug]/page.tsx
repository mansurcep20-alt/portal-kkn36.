import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FileText } from "lucide-react";
import { Empty, PageHeader, Photo, SectionTitle } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { getActivities, getGallery, getProgram } from "@/lib/data";
import { formatDate, safeUrl } from "@/lib/format";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const p = await getProgram((await params).slug);
  return p ? { title: p.title, description: p.summary ?? undefined, alternates: { canonical: `/program/${p.slug}` } } : {};
}

export default async function Page({ params }: Props) {
  const p = await getProgram((await params).slug);
  if (!p) notFound();
  const [media, activities] = await Promise.all([getGallery({ programId: p.id }), getActivities({ programId: p.id })]);
  return (
    <>
      <PageHeader title={p.title} lead={p.summary || p.category} />
      <div className="wrap space-y-14 py-14">
        <div className="grid gap-10 lg:grid-cols-[2fr_1fr]">
          <div>
            {p.image_url && <Photo src={p.image_url} alt={p.title} className="mb-8 aspect-video" sizes="(max-width: 1024px) 100vw, 66vw" />}
            <p className="prose-text">{p.description || "Deskripsi program akan segera dilengkapi."}</p>
          </div>
          <aside className="h-fit space-y-3 border-t-4 border-gold bg-mist p-6 text-sm">
            <p><span className="block text-muted">Kategori</span><strong>{p.category}</strong></p>
            <p><span className="block text-muted">Status pelaksanaan</span><strong>{p.status}</strong></p>
            {p.members && <p><span className="block text-muted">Penanggung jawab</span><strong>{p.members.name}</strong></p>}
            {safeUrl(p.document_url) && <a href={p.document_url!} target="_blank" rel="noreferrer" className="btn-primary w-full"><FileText className="size-4" />Buka Dokumen</a>}
          </aside>
        </div>
        {activities.length > 0 && (
          <section><SectionTitle title="Kegiatan Terkait" />
            <ul className="divide-y divide-line">{activities.map((a) => <li key={a.id} className="py-3"><Link href={`/kegiatan/${a.id}`} className="font-semibold hover:text-emerald">{a.title}</Link><span className="block text-sm text-muted">{formatDate(a.activity_date)}</span></li>)}</ul>
          </section>
        )}
        <section><SectionTitle title="Dokumentasi Program" />{media.length ? <Gallery items={media} /> : <Empty>Belum ada dokumentasi untuk program ini.</Empty>}</section>
      </div>
    </>
  );
}
