import type { Metadata } from "next";
import { Empty, PageHeader, Photo } from "@/components/ui";
import { getMembers } from "@/lib/data";

export const metadata: Metadata = { title: "Anggota Kelompok", alternates: { canonical: "/anggota" } };

export default async function Page() {
  const members = await getMembers();
  return (
    <>
      <PageHeader title="Anggota Kelompok" lead="Mahasiswa yang mengabdi di Desa Cihaur." />
      <div className="wrap py-16">
        {members.length ? (
          <ul className="grid grid-cols-2 gap-6 md:grid-cols-3 lg:grid-cols-4">
            {members.map((m) => (
              <li key={m.id} className="border border-line">
                <Photo src={m.photo_url} alt={m.name} person className="aspect-[3/4]" sizes="(max-width: 768px) 50vw, 25vw" />
                <div className="border-t-4 border-gold p-4">
                  <h2 className="font-bold">{m.name}</h2>
                  <p className="text-sm font-semibold text-emerald">{m.position}</p>
                  {m.study_program && <p className="text-sm text-muted">{m.study_program}</p>}
                  {m.bio && <p className="mt-2 text-sm leading-6 text-muted">{m.bio}</p>}
                </div>
              </li>
            ))}
          </ul>
        ) : <Empty>Data anggota belum tersedia.</Empty>}
      </div>
    </>
  );
}
