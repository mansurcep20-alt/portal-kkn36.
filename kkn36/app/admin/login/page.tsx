import Link from "next/link";
import { LoginForm } from "@/components/admin/login-form";
import { logout } from "../actions";

export default async function Page({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const forbidden = (await searchParams).error === "forbidden";
  return (
    <main className="grid min-h-screen place-items-center px-5">
      <div className="w-full max-w-sm border-t-4 border-gold bg-white p-8 shadow-xl shadow-forest/10">
        <h1 className="text-2xl font-bold">Login Administrator</h1>
        <p className="mt-1 text-sm text-muted">Portal KKN Kelompok 36 Desa Cihaur</p>
        {forbidden && (
          <div className="mt-4 bg-red-50 p-3 text-sm text-red-800" role="alert">
            Akun ini belum memiliki hak administrator.
            <form action={logout}><button className="mt-1 font-bold underline">Keluar dari akun ini</button></form>
          </div>
        )}
        <LoginForm />
        <Link href="/" className="mt-6 block text-center text-sm text-emerald hover:underline">Kembali ke website</Link>
      </div>
    </main>
  );
}
