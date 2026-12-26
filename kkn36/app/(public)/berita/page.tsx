import type { Metadata } from "next";
import Link from "next/link";
import { Search } from "lucide-react";
import { Card, Empty, PageHeader, grid, meta } from "@/components/ui";
import { ARTICLE_CATEGORIES } from "@/lib/constants";
import { getArticles } from "@/lib/data";

export const metadata: Metadata = { title: "Berita", alternates: { canonical: "/berita" } };

export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string; kategori?: string; halaman?: string }> }) {
  const sp = await searchParams;
  const q = typeof sp.q === "string" ? sp.q : "";
  const category = ARTICLE_CATEGORIES.find((c) => c === sp.kategori) ?? "";
  const page = Math.max(1, Math.trunc(Number(sp.halaman)) || 1);
  const { items, total } = await getArticles({ q, category, page });
  const pages = Math.max(1, Math.ceil(total / 9));
  const link = (n: number) => `/berita?${new URLSearchParams({ q, kategori: category, halaman: String(n) })}`;
  return (
    <>
      <PageHeader title="Berita" lead="Kabar, pengumuman, dan liputan pengabdian di Desa Cihaur." />
      <div className="wrap py-14">
        <form action="/berita" role="search" className="mb-8 grid gap-3 sm:grid-cols-[1fr_220px_auto]">
          <input name="q" defaultValue={q} placeholder="Cari berita…" aria-label="Cari berita" className="field" />
          <select name="kategori" defaultValue={category} aria-label="Kategori" className="field">
            <option value="">Semua kategori</option>{ARTICLE_CATEGORIES.map((c) => <option key={c}>{c}</option>)}
          </select>
          <button className="btn-primary"><Search className="size-4" />Cari</button>
        </form>
        {items.length ? <div className={grid}>{items.map((a) => <Card key={a.id} href={`/berita/${a.slug}`} image={a.thumbnail_url} title={a.title} meta={meta(a.category, a.published_at)} summary={a.excerpt} />)}</div>
          : <Empty>{q || category ? <>Tidak ada berita yang cocok. <Link href="/berita" className="font-semibold text-emerald underline">Hapus pencarian</Link></> : "Belum ada berita yang terbit."}</Empty>}
        {pages > 1 && (
          <nav aria-label="Halaman berita" className="mt-10 flex items-center justify-center gap-4 text-sm">
            {page > 1 && <Link href={link(page - 1)} className="btn-outline">Sebelumnya</Link>}
            <span>Halaman {page} dari {pages}</span>
            {page < pages && <Link href={link(page + 1)} className="btn-outline">Berikutnya</Link>}
          </nav>
        )}
      </div>
    </>
  );
}
