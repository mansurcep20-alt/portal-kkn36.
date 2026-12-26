import type { Metadata } from "next";
import { Card, Chips, Empty, PageHeader, grid } from "@/components/ui";
import { PROGRAM_CATEGORIES } from "@/lib/constants";
import { getPrograms } from "@/lib/data";

export const metadata: Metadata = { title: "Program Kerja", alternates: { canonical: "/program" } };

export default async function Page({ searchParams }: { searchParams: Promise<{ kategori?: string }> }) {
  const { kategori } = await searchParams;
  const active = PROGRAM_CATEGORIES.find((c) => c === kategori);
  const programs = await getPrograms(active);
  return (
    <>
      <PageHeader title="Program Kerja" lead="Rencana dan pelaksanaan pengabdian di tujuh bidang." />
      <div className="wrap py-14">
        <Chips base="/program" items={PROGRAM_CATEGORIES} active={active} />
        {programs.length ? <div className={grid}>{programs.map((p) => <Card key={p.id} href={`/program/${p.slug}`} image={p.image_url} title={p.title} meta={`${p.category} · ${p.status}`} summary={p.summary} action="Lihat detail" />)}</div>
          : <Empty>Belum ada program pada kategori ini.</Empty>}
      </div>
    </>
  );
}
