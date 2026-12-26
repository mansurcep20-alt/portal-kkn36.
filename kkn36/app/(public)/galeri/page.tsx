import type { Metadata } from "next";
import { Chips, Empty, PageHeader } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { GALLERY_CATEGORIES } from "@/lib/constants";
import { getGallery } from "@/lib/data";

export const metadata: Metadata = { title: "Galeri", alternates: { canonical: "/galeri" } };

export default async function Page({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const { kategori } = await searchParams;
  const category = GALLERY_CATEGORIES.find((c) => c === kategori);
  const items = await getGallery({ category });
  return (
    <>
      <PageHeader title="Galeri Dokumentasi" lead="Foto dan video perjalanan pengabdian Kelompok 36." />
      <div className="wrap py-14">
        <Chips base="/galeri" items={GALLERY_CATEGORIES} active={category} />
        {items.length ? <Gallery key={category ?? "semua"} items={items} /> : <Empty>Belum ada dokumentasi pada kategori ini.</Empty>}
      </div>
    </>
  );
}
