export const SITE = {
  name: "Portal Resmi KKN Kelompok 36 Desa Cihaur",
  short: "KKN Kelompok 36",
  university: "Universitas Islam KH. Ruhiat Cipasung",
  location: "Desa Cihaur, Kecamatan Manonjaya, Kabupaten Tasikmalaya, Jawa Barat",
  tagline: "Mengabdi dengan Ilmu, Bergerak dengan Aksi, Berdampak untuk Negeri.",
  year: 2027,
  url: process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000",
};
export const NAV = [
  ["/", "Beranda"], ["/profil", "Profil"], ["/program", "Program Kerja"], ["/kegiatan", "Kegiatan"],
  ["/berita", "Berita"], ["/galeri", "Galeri"], ["/desa", "Data Desa"], ["/kontak", "Kontak"],
] as const;
export const PROGRAM_CATEGORIES = ["Pendidikan", "Keagamaan", "Sosial dan Kemasyarakatan", "Ekonomi Kreatif", "Kesehatan", "Lingkungan", "Teknologi dan Digitalisasi"];
export const PROGRAM_STATUS = ["Direncanakan", "Berlangsung", "Selesai"];
export const ARTICLE_CATEGORIES = ["Berita", "Pengumuman", "Artikel", "Liputan Kegiatan"];
export const GALLERY_CATEGORIES = ["Kegiatan Harian", "Program Kerja", "Keagamaan", "Pendidikan", "Sosial Masyarakat", "Dokumentasi Penutupan"];
