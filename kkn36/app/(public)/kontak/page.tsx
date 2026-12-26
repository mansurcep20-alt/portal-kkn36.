import type { Metadata } from "next";
import { Mail, MapPin, Phone } from "lucide-react";
import { MapEmbed, PageHeader } from "@/components/ui";
import { SITE } from "@/lib/constants";
import { getSettings, getVillage } from "@/lib/data";

export const metadata: Metadata = { title: "Kontak", alternates: { canonical: "/kontak" } };

export default async function Page() {
  const [s, v] = await Promise.all([getSettings(), getVillage()]);
  const wa = s.phone?.replace(/\D/g, "").replace(/^0/, "62");
  return (
    <>
      <PageHeader title="Kontak" lead="Hubungi atau kunjungi posko KKN Kelompok 36." />
      <div className="wrap grid gap-10 py-14 lg:grid-cols-[1fr_1.4fr]">
        <ul className="space-y-6">
          <li className="flex gap-4"><MapPin className="text-emerald" /><div><h2 className="font-bold">Alamat</h2><p className="text-muted">{s.address || SITE.location}</p></div></li>
          <li className="flex gap-4"><Mail className="text-emerald" /><div><h2 className="font-bold">Email</h2>{s.email ? <a href={`mailto:${s.email}`} className="text-emerald underline">{s.email}</a> : <p className="text-muted">Belum tersedia</p>}</div></li>
          <li className="flex gap-4"><Phone className="text-emerald" /><div><h2 className="font-bold">Telepon / WhatsApp</h2>{s.phone ? <><p className="text-muted">{s.phone}</p><a href={`https://wa.me/${wa}`} target="_blank" rel="noreferrer" className="btn-primary mt-2">Kirim pesan WhatsApp</a></> : <p className="text-muted">Belum tersedia</p>}</div></li>
        </ul>
        <MapEmbed query={v.map_query || "Desa Cihaur, Manonjaya, Tasikmalaya"} />
      </div>
    </>
  );
}
