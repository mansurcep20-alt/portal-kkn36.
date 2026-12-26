import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ImageIcon, Inbox, UserRound } from "lucide-react";
import { SUPABASE_URL } from "@/lib/supabase";
import { formatDate } from "@/lib/format";

export function Photo({ src, alt, className = "", sizes = "(max-width: 768px) 100vw, 33vw", person = false, priority = false }: { src?: string | null; alt: string; className?: string; sizes?: string; person?: boolean; priority?: boolean }) {
  const Icon = person ? UserRound : ImageIcon;
  const optimizable = src?.startsWith("/") || Boolean(SUPABASE_URL && src?.startsWith(SUPABASE_URL));
  return (
    <div className={`relative overflow-hidden bg-mist ${className}`}>
      {src ? (
        <Image src={src} alt={alt} fill sizes={sizes} priority={priority} unoptimized={!optimizable || src.endsWith(".svg")} className="object-cover" />
      ) : (
        <div className="absolute inset-0 grid place-items-center text-emerald/30" role="img" aria-label={`Foto ${alt} belum tersedia`}><Icon className="size-10" /></div>
      )}
    </div>
  );
}

export function PageHeader({ title, lead }: { title: string; lead: string }) {
  return (
    <header className="border-b-4 border-gold bg-forest py-14 text-white sm:py-20">
      <div className="wrap">
        <nav aria-label="Breadcrumb" className="mb-4 text-sm text-white/70"><Link href="/" className="hover:text-gold-soft">Beranda</Link> / <span>{title}</span></nav>
        <h1 className="max-w-3xl text-3xl font-bold tracking-tight sm:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl leading-7 text-white/80">{lead}</p>
      </div>
    </header>
  );
}

export function SectionTitle({ title, href, linkLabel }: { title: string; href?: string; linkLabel?: string }) {
  return (
    <div className="mb-10 flex flex-wrap items-end justify-between gap-4 border-b border-line">
      <h2 className="-mb-px border-b-4 border-gold pb-3 text-2xl font-bold tracking-tight sm:text-3xl">{title}</h2>
      {href && <Link href={href} className="mb-3 inline-flex items-center gap-1 text-sm font-semibold text-emerald hover:underline">{linkLabel}<ArrowRight className="size-4" /></Link>}
    </div>
  );
}

export function Empty({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-sm border border-dashed border-line bg-white px-6 py-12 text-center text-sm text-muted">
      <Inbox className="mx-auto mb-3 size-7 text-emerald/50" />{children}
    </div>
  );
}

export function Card({ href, image, title, meta, summary, action = "Baca selengkapnya" }: { href: string; image?: string | null; title: string; meta: React.ReactNode; summary?: string | null; action?: string }) {
  return (
    <article className="group flex flex-col border border-line bg-white transition hover:shadow-xl hover:shadow-forest/10">
      <Photo src={image} alt={title} className="aspect-[16/10]" />
      <div className="flex flex-1 flex-col p-5">
        <p className="text-xs font-semibold text-emerald">{meta}</p>
        <h3 className="mt-2 text-lg font-bold leading-snug group-hover:text-emerald"><Link href={href}>{title}</Link></h3>
        {summary && <p className="mt-2 line-clamp-3 text-sm leading-6 text-muted">{summary}</p>}
        <Link href={href} aria-label={`${action}: ${title}`} className="mt-auto inline-flex items-center gap-1 pt-4 text-sm font-semibold text-emerald">{action}<ArrowRight className="size-4" /></Link>
      </div>
    </article>
  );
}
export const meta = (a: string, date?: string) => (date ? `${a} · ${formatDate(date)}` : a);
export const grid = "grid gap-6 sm:grid-cols-2 lg:grid-cols-3";

export function Chips({ base, items, active }: { base: string; items: string[]; active?: string }) {
  return (
    <nav aria-label="Filter kategori" className="mb-8 flex flex-wrap gap-2">
      {["", ...items].map((c) => (
        <Link key={c || "semua"} href={c ? `${base}?kategori=${encodeURIComponent(c)}` : base} aria-current={(active ?? "") === c ? "page" : undefined}
          className={`rounded-full border px-4 py-1.5 text-sm font-medium ${(active ?? "") === c ? "border-emerald bg-emerald text-white" : "border-line hover:border-emerald"}`}>
          {c || "Semua"}
        </Link>
      ))}
    </nav>
  );
}

export function MapEmbed({ query }: { query: string }) {
  const q = encodeURIComponent(query);
  return (
    <div>
      <iframe title={`Peta ${query}`} src={`https://maps.google.com/maps?q=${q}&z=14&output=embed`} loading="lazy" referrerPolicy="no-referrer-when-downgrade" className="h-80 w-full border border-line sm:h-96" />
      <a href={`https://www.google.com/maps/search/?api=1&query=${q}`} target="_blank" rel="noreferrer" className="mt-2 inline-block text-sm font-semibold text-emerald hover:underline">Buka di Google Maps</a>
    </div>
  );
}
