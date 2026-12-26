import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { PageHeader, Photo, meta } from "@/components/ui";
import { getArticle } from "@/lib/data";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const a = await getArticle((await params).slug);
  if (!a) return {};
  return {
    title: a.title, description: a.excerpt ?? undefined, alternates: { canonical: `/berita/${a.slug}` },
    openGraph: { type: "article", title: a.title, images: a.thumbnail_url ? [a.thumbnail_url] : [] },
  };
}

export default async function Page({ params }: Props) {
  const a = await getArticle((await params).slug);
  if (!a) notFound();
  return (
    <>
      <PageHeader title={a.title} lead={meta(a.category, a.published_at)} />
      <article className="wrap max-w-3xl py-14">
        {a.thumbnail_url && <Photo src={a.thumbnail_url} alt={a.title} className="mb-8 aspect-video" sizes="(max-width: 768px) 100vw, 768px" priority />}
        <div className="prose-text text-[1.05rem]">{a.content}</div>
        <Link href="/berita" className="btn-outline mt-10">Kembali ke Berita</Link>
      </article>
    </>
  );
}
