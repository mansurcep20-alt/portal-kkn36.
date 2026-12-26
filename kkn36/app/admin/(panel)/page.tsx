import Link from "next/link";
import { RESOURCES } from "@/lib/resources";
import { requireAdmin } from "@/lib/supabase-server";

export default async function Dashboard() {
  const { db } = await requireAdmin();
  const items = await Promise.all(Object.entries(RESOURCES).filter(([, r]) => !r.single).map(async ([key, r]) => {
    const { count, error } = await db.from(r.table).select("id", { count: "exact", head: true });
    if (error) throw new Error(error.message);
    return { key, title: r.title, count: count ?? 0 };
  }));
  const max = Math.max(1, ...items.map((i) => i.count));
  return (
    <>
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <ul className="mt-6 divide-y divide-line bg-white">
        {items.map((i) => (
          <li key={i.key}>
            <Link href={`/admin/${i.key}`} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-2 p-4 hover:bg-mist sm:grid-cols-[200px_1fr_60px]">
              <span className="font-semibold">{i.title}</span>
              <span className="order-last col-span-2 h-2 bg-mist sm:order-none sm:col-span-1" aria-hidden><span className="block h-full bg-emerald" style={{ width: `${(i.count / max) * 100}%` }} /></span>
              <span className="text-right text-xl font-bold tabular-nums">{i.count}</span>
            </Link>
          </li>
        ))}
      </ul>
    </>
  );
}
