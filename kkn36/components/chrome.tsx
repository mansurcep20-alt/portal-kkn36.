import Image from "next/image";
import Link from "next/link";
import { Mail, MapPin, Phone } from "lucide-react";
import { NAV, SITE } from "@/lib/constants";
import { safeUrl } from "@/lib/format";
import type { Settings } from "@/lib/types";

const socials = (s: Settings) =>
  ([["Instagram", s.instagram_url], ["YouTube", s.youtube_url], ["TikTok", s.tiktok_url], ["Facebook", s.facebook_url]] as const)
    .filter(([, url]) => safeUrl(url));

export function TopBar({ s }: { s: Settings }) {
  return (
    <div className="bg-[#061f18] text-xs text-white/75">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-x-6 gap-y-1 px-5 py-2 sm:px-8">
        <p className="font-semibold text-gold-soft">{SITE.university}</p>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <span className="inline-flex items-center gap-1.5"><MapPin className="size-3.5" />Cihaur, Manonjaya, Tasikmalaya</span>
          {s.email && <a href={`mailto:${s.email}`} className="inline-flex items-center gap-1.5 hover:text-white"><Mail className="size-3.5" />{s.email}</a>}
          {s.phone && <a href={`tel:${s.phone.replace(/[^+\d]/g, "")}`} className="inline-flex items-center gap-1.5 hover:text-white"><Phone className="size-3.5" />{s.phone}</a>}
          {socials(s).map(([name, url]) => <a key={name} href={url!} target="_blank" rel="noreferrer" className="hover:text-white">{name}</a>)}
        </div>
      </div>
    </div>
  );
}

export function Footer({ s }: { s: Settings }) {
  return (
    <footer className="border-t-4 border-gold bg-forest text-sm text-white/75">
      <div className="wrap grid gap-10 py-14 md:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Image src="/logo.svg" alt="Logo KKN Kelompok 36" width={56} height={56} unoptimized />
          <p className="mt-4 text-base font-bold text-white">{SITE.name}</p>
          <p className="mt-1">{SITE.university}</p>
          <p className="mt-4 max-w-sm italic text-gold-soft">“{SITE.tagline}”</p>
        </div>
        <nav aria-label="Navigasi cepat">
          <h2 className="mb-4 font-bold text-white">Navigasi Cepat</h2>
          <ul className="grid grid-cols-2 gap-2">
            {[...NAV, ["/anggota", "Anggota"] as const].map(([href, label]) => <li key={href}><Link href={href} className="hover:text-gold-soft">{label}</Link></li>)}
          </ul>
        </nav>
        <div>
          <h2 className="mb-4 font-bold text-white">Lokasi Pengabdian</h2>
          <p className="leading-6">{s.address || SITE.location}</p>
          <div className="mt-4 flex flex-wrap gap-4">{socials(s).map(([name, url]) => <a key={name} href={url!} target="_blank" rel="noreferrer" className="font-semibold text-white hover:text-gold-soft">{name}</a>)}</div>
        </div>
      </div>
      <p className="border-t border-white/10 py-5 text-center text-xs">© {SITE.year} KKN Kelompok 36 Desa Cihaur. {SITE.university}.</p>
    </footer>
  );
}
