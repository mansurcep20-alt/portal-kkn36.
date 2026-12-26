import type { Metadata } from "next";
import { Card, Empty, PageHeader, grid, meta } from "@/components/ui";
import { getActivities } from "@/lib/data";

export const metadata: Metadata = { title: "Kegiatan", alternates: { canonical: "/kegiatan" } };

export default async function Page() {
  const items = await getActivities();
  return (
    <>
      <PageHeader title="Kegiatan" lead="Catatan kegiatan Kelompok 36 bersama masyarakat." />
      <div className="wrap py-14">
        {items.length ? <div className={grid}>{items.map((a) => <Card key={a.id} href={`/kegiatan/${a.id}`} image={a.image_url} title={a.title} meta={meta(a.location || "Desa Cihaur", a.activity_date)} summary={a.description} action="Lihat detail" />)}</div>
          : <Empty>Belum ada kegiatan yang dicatat.</Empty>}
      </div>
    </>
  );
}
