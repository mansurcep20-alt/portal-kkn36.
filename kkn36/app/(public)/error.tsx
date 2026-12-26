"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap py-24 text-center" role="alert">
      <h1 className="text-2xl font-bold">Data belum bisa dimuat</h1>
      <p className="mt-3 text-muted">Terjadi gangguan saat mengambil data. Silakan coba lagi.</p>
      <button type="button" onClick={reset} className="btn-primary mt-6">Coba lagi</button>
    </div>
  );
}
