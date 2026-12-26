import type { Metadata } from "next";
import { MapEmbed, PageHeader, Photo } from "@/components/ui";
import { getVillage } from "@/lib/data";

export const metadata: Metadata = { title: "Data Desa Cihaur", alternates: { canonical: "/desa" } };

export default async function Page() {
  const v = await getVillage();
  const sections = [["Sejarah Desa", v.history], ["Kondisi Geografis", v.geography], ["Potensi Desa", v.potential], ["Kondisi Sosial Masyarakat", v.social], ["Potensi Ekonomi", v.economy], ["Pendidikan", v.education], ["Sarana Keagamaan", v.religion]] as const;
  return (
    <>
      <PageHeader title="Profil Desa Cihaur" lead="Kecamatan Manonjaya, Kabupaten Tasikmalaya, Jawa Barat." />
      <div className="wrap py-14">
        {v.image_url && <Photo src={v.image_url} alt="Desa Cihaur" className="mb-12 aspect-[21/9]" sizes="100vw" />}
        <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
          {sections.map(([t, text]) => (
            <section key={t} className="border-t-2 border-line pt-5">
              <h2 className="text-xl font-bold">{t}</h2>
              <p className={text ? "prose-text mt-3" : "mt-3 text-sm italic text-muted"}>{text || "Data belum diisi oleh administrator."}</p>
            </section>
          ))}
        </div>
        <section className="mt-14"><h2 className="mb-4 text-2xl font-bold">Peta Lokasi</h2><MapEmbed query={v.map_query || "Desa Cihaur, Manonjaya, Tasikmalaya"} /></section>
      </div>
    </>
  );
}
