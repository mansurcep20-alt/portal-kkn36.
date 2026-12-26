"use client";
import { useEffect, useState } from "react";
import { usePathname, useRouter } from "next/navigation";

const MESSAGES: Record<string, [string, boolean]> = {
  tersimpan: ["Data berhasil disimpan.", true], terhapus: ["Data berhasil dihapus.", true], gagal: ["Data gagal dihapus.", false],
};
export function Toast({ code }: { code?: string }) {
  const router = useRouter();
  const path = usePathname();
  const [shown, setShown] = useState<[string, boolean] | null>(null);
  useEffect(() => {
    if (!code || !MESSAGES[code]) return;
    setShown(MESSAGES[code]);
    router.replace(path, { scroll: false });
  }, [code, path, router]);
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setShown(null), 4000);
    return () => clearTimeout(t);
  }, [shown]);
  return (
    <div aria-live="polite" className="fixed bottom-5 right-5 z-50">
      {shown && <p className={`px-5 py-3 text-sm font-semibold text-white shadow-xl ${shown[1] ? "bg-emerald" : "bg-red-700"}`}>{shown[0]}</p>}
    </div>
  );
}
