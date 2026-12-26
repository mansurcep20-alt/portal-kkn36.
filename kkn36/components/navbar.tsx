"use client";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { LogIn, Menu, X } from "lucide-react";
import { NAV } from "@/lib/constants";

export function Navbar() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const active = (href: string) => (href === "/" ? path === "/" : path.startsWith(href));
  const links = NAV.map(([href, label]) => (
    <Link key={href} href={href} onClick={() => setOpen(false)} aria-current={active(href) ? "page" : undefined}
      className={`border-b-2 py-3 text-sm font-medium xl:py-1 ${active(href) ? "border-gold text-gold-soft" : "border-transparent text-white/85 hover:text-gold-soft"}`}>
      {label}
    </Link>
  ));
  return (
    <header className="sticky top-0 z-40 bg-forest text-white shadow-lg shadow-black/10">
      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-5 sm:px-8">
        <Link href="/" onClick={() => setOpen(false)} className="flex shrink-0 items-center gap-3">
          <Image src="/logo.svg" alt="Logo KKN Kelompok 36" width={44} height={44} unoptimized />
          <span className="leading-tight"><span className="block text-sm font-bold">Portal KKN Kelompok 36</span><span className="block text-xs text-white/65">Desa Cihaur</span></span>
        </Link>
        <nav aria-label="Navigasi utama" className="hidden items-center gap-4 xl:flex">{links}</nav>
        <Link href="/admin" className="btn hidden border border-gold/70 !py-2 text-gold-soft hover:bg-gold hover:text-forest xl:inline-flex"><LogIn className="size-4" />Login Admin</Link>
        <button type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu-mobile" aria-label={open ? "Tutup menu" : "Buka menu"} className="p-2 xl:hidden">
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <AnimatePresence>
        {open && (
          <motion.nav id="menu-mobile" aria-label="Navigasi seluler" initial={{ height: 0 }} animate={{ height: "auto" }} exit={{ height: 0 }} className="max-h-[75vh] overflow-y-auto border-t border-white/10 xl:hidden">
            <div className="flex flex-col items-start px-5 py-3">
              {links}
              <Link href="/admin" className="btn-gold my-3 w-full">Login Admin</Link>
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
