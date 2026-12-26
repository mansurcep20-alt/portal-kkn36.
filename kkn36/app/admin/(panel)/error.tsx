"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return <div role="alert" className="bg-white p-8"><p className="font-bold">Terjadi kesalahan saat memuat data.</p><button type="button" onClick={reset} className="btn-primary mt-4">Coba lagi</button></div>;
}
