import { Footer, TopBar } from "@/components/chrome";
import { Navbar } from "@/components/navbar";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";

export default async function PublicLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  return (
    <>
      <a href="#konten" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-gold focus:p-3">Langsung ke konten</a>
      <TopBar s={s} />
      <Navbar />
      <main id="konten" className="min-h-[60vh]">{children}</main>
      <Footer s={s} />
    </>
  );
}
