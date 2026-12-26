import type { Metadata } from "next";
import Link from "next/link";
import { PageHeader, Photo, SectionTitle } from "@/components/ui";
import { Greetings } from "@/components/greetings";
import { SITE } from "@/lib/constants";
import { getSettings } from "@/lib/data";

export const metadata: Metadata = { title: "Profil KKN", alternates: { canonical: "/profil" } };

export default async function Page() {
  const s = await getSettings();
  const blank = "Informasi ini akan segera dilengkapi.";
  return (
    <>
      <PageHeader title="Profil KKN" lead={`Mengenal Kelompok 36 ${SITE.university}.`} />
      <div className="wrap space-y-20 py-16">
        <section className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <div className="space-y-10">
            {[["Sejarah Singkat Kelompok", s.history], ["Visi", s.vision], ["Misi", s.mission], ["Tujuan Pengabdian", s.goals]].map(([t, v]) => (
              <div key={t}><h2 className="text-2xl font-bold">{t}</h2><p className="prose-text mt-3">{v || blank}</p></div>
            ))}
          </div>
          <aside className="h-fit border-t-4 border-gold bg-mist p-6">
            <h2 className="text-lg font-bold">Identitas Kelompok</h2>
            <dl className="mt-4 space-y-3 text-sm">
              {[["Kelompok", "36"], ["Tahun", String(SITE.year)], ["Universitas", SITE.university], ["Lokasi", SITE.location], ["Ketua", s.leader_name || "-"]].map(([k, v]) => (
                <div key={k}><dt className="text-muted">{k}</dt><dd className="font-semibold">{v}</dd></div>
              ))}
            </dl>
            <Link href="/anggota" className="btn-primary mt-6 w-full">Lihat Anggota</Link>
          </aside>
        </section>
        <section>
          <SectionTitle title="Dosen Pembimbing Lapangan" />
          <div className="grid gap-8 sm:grid-cols-[220px_1fr]">
            <Photo src={s.dpl_photo_url} alt={s.dpl_name || "Dosen Pembimbing Lapangan"} person className="aspect-[3/4] w-52 sm:w-full" sizes="220px" />
            <div><h3 className="text-xl font-bold">{s.dpl_name || "Belum diisi"}</h3><p className="prose-text mt-3">{s.dpl_profile || blank}</p></div>
          </div>
        </section>
        <section><SectionTitle title="Sambutan" /><Greetings s={s} /></section>
      </div>
    </>
  );
}
