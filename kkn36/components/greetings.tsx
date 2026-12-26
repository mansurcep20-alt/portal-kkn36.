import { Photo } from "./ui";
import type { Settings } from "@/lib/types";

export function Greetings({ s }: { s: Settings }) {
  const list = [
    ["Kepala Desa Cihaur", s.village_head_name, s.village_head_photo_url, s.village_head_greeting],
    ["Dosen Pembimbing Lapangan", s.dpl_name, s.dpl_photo_url, s.dpl_greeting],
    ["Ketua Kelompok 36", s.leader_name, s.leader_photo_url, s.leader_greeting],
  ] as const;
  return (
    <div className="divide-y divide-line">
      {list.map(([role, name, photo, text]) => (
        <article key={role} className="grid gap-6 py-8 first:pt-0 sm:grid-cols-[180px_1fr] sm:gap-10">
          <Photo src={photo} alt={name || role} person className="aspect-[3/4] w-40 border-b-4 border-gold sm:w-full" sizes="180px" />
          <div>
            <h3 className="text-xl font-bold">Sambutan {role}</h3>
            <p className="prose-text mt-3">{text || "Naskah sambutan akan segera ditampilkan."}</p>
            <p className="mt-4 text-sm font-bold text-emerald">{name || "Nama belum diisi"}<span className="block font-normal text-muted">{role}</span></p>
          </div>
        </article>
      ))}
    </div>
  );
}
