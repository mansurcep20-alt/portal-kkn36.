import Link from "next/link";
export default function NotFound() {
  return (
    <main className="wrap py-28 text-center">
      <h1 className="text-3xl font-bold">Halaman tidak ditemukan</h1>
      <p className="mt-3 text-muted">Tautan mungkin sudah berubah atau konten telah dihapus.</p>
      <Link href="/" className="btn-primary mt-6">Kembali ke Beranda</Link>
    </main>
  );
}
