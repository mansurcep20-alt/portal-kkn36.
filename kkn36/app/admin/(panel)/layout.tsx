import Link from "next/link";
import { ExternalLink, LogOut } from "lucide-react";
import { logout } from "../actions";
import { RESOURCES } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase-server";

export const dynamic = "force-dynamic";

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const { user } = await requireAdmin();
  const links = [["/admin", "Dashboard"], ...Object.entries(RESOURCES).map(([k, r]) => [`/admin/${k}`, r.title])];
  return (
    <div className="lg:grid lg:grid-cols-[240px_1fr]">
      <aside className="bg-forest p-5 text-white lg:min-h-screen">
        <p className="font-bold">Admin KKN 36</p>
        <p className="truncate text-xs text-white/60">{user.email}</p>
        <nav aria-label="Menu admin" className="mt-5 flex gap-1 overflow-x-auto lg:flex-col">
          {links.map(([href, label]) => <Link key={href} href={href} className="whitespace-nowrap rounded-sm px-3 py-2 text-sm hover:bg-white/10">{label}</Link>)}
        </nav>
        <div className="mt-4 flex gap-4 border-t border-white/15 pt-4 text-sm lg:flex-col">
          <Link href="/" className="inline-flex items-center gap-2"><ExternalLink className="size-4" />Lihat website</Link>
          <form action={logout}><button className="inline-flex cursor-pointer items-center gap-2 text-gold-soft"><LogOut className="size-4" />Logout</button></form>
        </div>
      </aside>
      <main className="min-w-0 p-5 sm:p-8">{children}</main>
    </div>
  );
}
