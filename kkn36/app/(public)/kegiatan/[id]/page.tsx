import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageHeader, Photo, SectionTitle, meta } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { getActivity, getGallery } from "@/lib/data";

type Props = { params: Promise<{ id: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getActivity((await params).id);
  return a ? { title: a.title } : {};
}

export default async function Page({ params }: Props) {
  const a = await getActivity((await params).id);
  if (!a) notFound();
  const media = await getGallery({ activityId: a.id });
  return (
    <>
      <PageHeader title={a.title} lead={meta(a.location || "Desa Cihaur", a.activity_date)} />
      <div className="wrap max-w-4xl py-14">
        {a.image_url && <Photo src={a.image_url} alt={a.title} className="mb-8 aspect-video" sizes="(max-width: 896px) 100vw, 896px" />}
        <p className="prose-text">{a.description || "Uraian kegiatan akan segera dilengkapi."}</p>
        {media.length > 0 && <section className="mt-14"><SectionTitle title="Dokumentasi" /><Gallery items={media} /></section>}
      </div>
    </>
  );
}
