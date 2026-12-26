# Portal Resmi KKN Kelompok 36 Desa Cihaur

Next.js (App Router) · TypeScript · Tailwind CSS · Supabase · Lucide · Framer Motion

## 1. Siapkan Supabase
1. Buat project di https://supabase.com.
2. Buka **SQL Editor**, tempel seluruh isi `supabase/schema.sql`, lalu **Run**.
3. Buka **Authentication > Users > Add user**: isi email dan kata sandi admin, centang *Auto Confirm User*.
4. Jadikan akun itu admin (ganti emailnya) di SQL Editor:
   ```sql
   update public.profiles set role = 'admin'
   where id = (select id from auth.users where email = 'EMAIL_ADMIN_ANDA');
   ```
5. Sebaiknya matikan pendaftaran mandiri: **Authentication > Sign In / Providers > Allow new users to sign up**.
6. Salin **Project URL** dan kunci **anon / publishable** dari **Project Settings > API**.

## 2. Jalankan di komputer
Butuh Node.js 20.9 atau lebih baru.
```bash
cp .env.example .env.local   # lalu isi nilainya
npm install
npm run dev                  # http://localhost:3000
```
Admin ada di `/admin`.

## 3. Online di Vercel
1. Unggah folder ini ke repository GitHub (tanpa `node_modules` dan `.env.local`).
2. Di https://vercel.com pilih **Add New > Project**, lalu impor repository tersebut.
3. Isi **Environment Variables**: `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `NEXT_PUBLIC_SITE_URL`.
4. Klik **Deploy**. Setelah alamat website keluar, samakan `NEXT_PUBLIC_SITE_URL` dengan alamat itu, lalu **Redeploy**.

Jangan pernah memasukkan kunci `service_role` / `secret`. Website ini tidak membutuhkannya.

## 4. Mengisi konten (menu admin)
| Menu | Isi |
|---|---|
| Pengaturan Website | foto hero, sejarah, visi, misi, tujuan, sambutan, DPL, kontak, media sosial |
| Profil Desa | data desa dan lokasi peta |
| Anggota | foto, jabatan, program studi |
| Program Kerja / Kegiatan | rencana, status, dokumen PDF |
| Galeri | foto, video MP4, atau tautan YouTube |
| Berita | centang **Terbitkan** agar tampil |
| Statistik Tambahan | angka selain hitungan otomatis |

Data awal yang sudah diisikan (bisa diubah): nama DPL, nama ketua, anggota Rizki Abdul Fatah dan Cep Mansur, alamat, dan deskripsi hero.
Data desa sengaja dikosongkan.

Logo sementara: `public/logo.svg` dan `app/icon.svg`. Ganti dengan logo asli memakai nama yang sama.

## Struktur
```
app/(public)/     halaman publik
app/admin/        login, dashboard, CRUD, server actions
components/       komponen yang dipakai ulang
lib/resources.ts  definisi form admin (tambah kolom cukup di sini + SQL)
lib/data.ts       pembacaan data Supabase
supabase/         tabel, relasi, RLS, storage
proxy.ts          penjaga rute /admin
```

## Uji setelah terhubung
Login, tambah satu berita dengan foto lalu terbitkan, cek di `/berita`, edit, hapus, kemudian logout.
