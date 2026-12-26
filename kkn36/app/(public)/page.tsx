import Image from "next/image";
import Link from "next/link";
import { Card, Empty, Photo, SectionTitle, grid, meta } from "@/components/ui";
import { Gallery } from "@/components/gallery";
import { Greetings } from "@/components/greetings";
import { Reveal } from "@/components/motion";
import { PROGRAM_CATEGORIES, SITE } from "@/lib/constants";
import { getActivities, getArticles, getGallery, getPrograms, getSettings, getStats, getVillage } from "@/lib/data";
import { SUPABASE_URL } from "@/lib/supabase";

export default async function Home() {
  const [s, programs, { items: news }, activities, media, stats, village] = await Promise.all([
    getSettings(), getPrograms(undefined, 3), getArticles({ perPage: 3 }), getActivities({ limit: 4 }), getGallery({ limit: 6 }), getStats(), getVillage(),
  ]);
  const hero = s.hero_image_url || "/hero-placeholder.svg";
  return (
    <>
      <section className="relative isolate flex min-h-[36rem] items-end overflow-hidden bg-forest text-white">
        <Image src={hero} alt="" fill priority sizes="100vw" unoptimized={hero.endsWith(".svg") || !(SUPABASE_URL && hero.startsWith(SUPABASE_URL))} className="-z-20 object-cover" />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest via-forest/85 to-forest/30" />
        <div className="wrap py-20">
          <p className="border-l-4 border-gold pl-3 text-sm font-semibold text-gold-soft">{SITE.university} · KKN {SITE.year}</p>
          <h1 className="mt-5 max-w-3xl text-4xl font-extrabold leading-[1.12] tracking-tight sm:text-6xl">Membangun Desa, Menginspirasi Perubahan.</h1>
          <p className="mt-6 max-w-xl leading-8 text-white/85">{s.hero_description || SITE.tagline}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/program" className="btn-gold">Jelajahi Program</Link>
            <Link href="/galeri" className="btn-outline hover:!bg-white/10">Lihat Dokumentasi</Link>
          </div>
        </div>
      </section>

      <section aria-label="Statistik KKN" className="border-b border-line bg-mist">
        <div className="wrap py-8">
          {stats.length ? (
            <dl className="grid grid-cols-2 gap-6 sm:grid-cols-3 lg:grid-cols-5">
              {stats.map((x) => (
                <div key={x.label} className="flex flex-col-reverse border-l-2 border-gold pl-4">
                  <dt className="text-sm text-muted">{x.label}</dt><dd className="text-3xl font-extrabold text-forest tabular-nums">{x.value}</dd>
                </div>
              ))}
            </dl>
          ) : <p className="text-center text-sm text-muted">Statistik akan tampil setelah data tersedia.</p>}
        </div>
      </section>

      <section className="wrap py-20">
        <Reveal>
          <SectionTitle title="Sambutan" href="/profil" linkLabel="Profil KKN" />
          <Greetings s={s} />
        </Reveal>
      </section>

      <section className="bg-mist py-20">
        <Reveal className="wrap">
          <SectionTitle title="Program Kerja" href="/program" linkLabel="Semua program" />
          <ul className="mb-8 flex flex-wrap gap-2">
            {PROGRAM_CATEGORIES.map((c) => <li key={c}><Link href={`/program?kategori=${encodeURIComponent(c)}`} className="block rounded-full border border-line bg-white px-4 py-1.5 text-sm hover:border-emerald">{c}</Link></li>)}
          </ul>
          {programs.length ? <div className={grid}>{programs.map((p) => <Card key={p.id} href={`/program/${p.slug}`} image={p.image_url} title={p.title} meta={`${p.category} · ${p.status}`} summary={p.summary} action="Lihat detail" />)}</div>
            : <Empty>Program kerja belum dipublikasikan.</Empty>}
        </Reveal>
      </section>

      <section className="wrap py-20">
        <div className="grid gap-12 lg:grid-cols-[2fr_1fr]">
          <Reveal>
            <SectionTitle title="Berita Terbaru" href="/berita" linkLabel="Semua berita" />
            {news.length ? <div className="grid gap-6 sm:grid-cols-2">{news.slice(0, 2).map((a) => <Card key={a.id} href={`/berita/${a.slug}`} image={a.thumbnail_url} title={a.title} meta={meta(a.category, a.published_at)} summary={a.excerpt} />)}</div>
              : <Empty>Belum ada berita yang terbit.</Empty>}
          </Reveal>
          <Reveal>
            <SectionTitle title="Kegiatan" href="/kegiatan" linkLabel="Semua" />
            {activities.length ? (
              <ul className="divide-y divide-line">
                {activities.map((a) => <li key={a.id} className="py-4 first:pt-0"><p className="text-xs font-semibold text-emerald">{meta(a.location || "Desa Cihaur", a.activity_date)}</p><Link href={`/kegiatan/${a.id}`} className="mt-1 block font-bold hover:text-emerald">{a.title}</Link></li>)}
              </ul>
            ) : <Empty>Belum ada kegiatan.</Empty>}
          </Reveal>
        </div>
      </section>

      <section className="bg-mist py-20">
        <Reveal className="wrap">
          <SectionTitle title="Dokumentasi" href="/galeri" linkLabel="Buka galeri" />
          {media.length ? <Gallery items={media} /> : <Empty>Foto dan video kegiatan akan tampil di sini.</Empty>}
        </Reveal>
      </section>

      <section className="wrap py-20">
        <Reveal className="grid items-center gap-10 md:grid-cols-2">
          <Photo src={village.image_url} alt="Desa Cihaur" className="aspect-[4/3]" sizes="(max-width: 768px) 100vw, 50vw" />
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Mengenal Desa Cihaur</h2>
            <p className="prose-text mt-4 line-clamp-6">{village.history || "Desa Cihaur berada di Kecamatan Manonjaya, Kabupaten Tasikmalaya. Profil lengkap desa akan dilengkapi oleh administrator."}</p>
            <Link href="/desa" className="btn-primary mt-6">Lihat Data Desa</Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
