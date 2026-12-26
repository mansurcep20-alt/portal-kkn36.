import { ARTICLE_CATEGORIES, GALLERY_CATEGORIES, PROGRAM_CATEGORIES, PROGRAM_STATUS } from "./constants";

export type Field = {
  name: string; label: string; required?: boolean; help?: string;
  type: "text" | "textarea" | "number" | "date" | "checkbox" | "select" | "image" | "file" | "media" | "url" | "relation";
  options?: string[]; relation?: { table: string; label: string };
};
export type Resource = { table: string; title: string; titleField: string; subtitle?: string; order: [string, boolean]; fields: Field[]; single?: boolean; slugFrom?: string };

const f = (name: string, label: string, type: Field["type"] = "text", extra: Partial<Field> = {}): Field => ({ name, label, type, ...extra });
const req = { required: true };

export const RESOURCES: Record<string, Resource> = {
  berita: { table: "articles", title: "Berita", titleField: "title", subtitle: "category", order: ["published_at", false], slugFrom: "title", fields: [
    f("title", "Judul", "text", req), f("category", "Kategori", "select", { options: ARTICLE_CATEGORIES, ...req }),
    f("published_at", "Tanggal publikasi", "date", req), f("excerpt", "Ringkasan", "textarea"), f("content", "Isi berita", "textarea", req),
    f("thumbnail_url", "Foto thumbnail", "image"), f("is_published", "Terbitkan (tampil di website)", "checkbox")] },
  program: { table: "programs", title: "Program Kerja", titleField: "title", subtitle: "status", order: ["created_at", false], slugFrom: "title", fields: [
    f("title", "Nama program", "text", req), f("category", "Kategori", "select", { options: PROGRAM_CATEGORIES, ...req }),
    f("status", "Status", "select", { options: PROGRAM_STATUS, ...req }), f("pic_member_id", "Penanggung jawab", "relation", { relation: { table: "members", label: "name" } }),
    f("summary", "Ringkasan", "textarea"), f("description", "Deskripsi lengkap", "textarea"), f("image_url", "Foto utama", "image"), f("document_url", "Dokumen (PDF)", "file")] },
  kegiatan: { table: "activities", title: "Kegiatan", titleField: "title", subtitle: "activity_date", order: ["activity_date", false], fields: [
    f("title", "Nama kegiatan", "text", req), f("activity_date", "Tanggal", "date", req), f("location", "Lokasi"),
    f("program_id", "Program kerja terkait", "relation", { relation: { table: "programs", label: "title" } }),
    f("description", "Uraian", "textarea"), f("image_url", "Foto", "image")] },
  galeri: { table: "galleries", title: "Galeri", titleField: "title", subtitle: "category", order: ["created_at", false], fields: [
    f("title", "Judul", "text", req), f("category", "Kategori", "select", { options: GALLERY_CATEGORIES, ...req }),
    f("media_type", "Jenis", "select", { options: ["foto", "video"], ...req }),
    f("media_url", "Foto / video", "media", { ...req, help: "Unggah foto atau MP4 (maks. 20 MB), atau tempel tautan YouTube." }),
    f("program_id", "Program kerja terkait", "relation", { relation: { table: "programs", label: "title" } }),
    f("activity_id", "Kegiatan terkait", "relation", { relation: { table: "activities", label: "title" } })] },
  anggota: { table: "members", title: "Anggota", titleField: "name", subtitle: "position", order: ["sort_order", true], fields: [
    f("name", "Nama", "text", req), f("position", "Jabatan", "text", req), f("study_program", "Program studi"),
    f("bio", "Deskripsi singkat", "textarea"), f("photo_url", "Foto", "image"), f("sort_order", "Urutan tampil (angka kecil di atas)", "number", req)] },
  statistik: { table: "statistics", title: "Statistik Tambahan", titleField: "label", subtitle: "value", order: ["sort_order", true], fields: [
    f("label", "Label", "text", req), f("value", "Angka", "number", req), f("sort_order", "Urutan", "number", req)] },
  desa: { table: "village_profiles", title: "Profil Desa", titleField: "id", order: ["id", true], single: true, fields: [
    f("history", "Sejarah desa", "textarea"), f("geography", "Kondisi geografis", "textarea"), f("potential", "Potensi desa", "textarea"),
    f("social", "Kondisi sosial masyarakat", "textarea"), f("economy", "Potensi ekonomi", "textarea"), f("education", "Pendidikan", "textarea"),
    f("religion", "Sarana keagamaan", "textarea"), f("image_url", "Foto desa", "image"),
    f("map_query", "Lokasi peta", "text", { ...req, help: "Nama tempat atau koordinat, mis. -7.35,108.31" })] },
  pengaturan: { table: "site_settings", title: "Pengaturan Website", titleField: "id", order: ["id", true], single: true, fields: [
    f("hero_description", "Deskripsi hero", "textarea"), f("hero_image_url", "Foto latar hero", "image"),
    f("history", "Sejarah singkat kelompok", "textarea"), f("vision", "Visi", "textarea"), f("mission", "Misi", "textarea"), f("goals", "Tujuan pengabdian", "textarea"),
    f("village_head_name", "Nama Kepala Desa"), f("village_head_photo_url", "Foto Kepala Desa", "image"), f("village_head_greeting", "Sambutan Kepala Desa", "textarea"),
    f("dpl_name", "Nama DPL"), f("dpl_photo_url", "Foto DPL", "image"), f("dpl_profile", "Profil DPL", "textarea"), f("dpl_greeting", "Sambutan DPL", "textarea"),
    f("leader_name", "Nama Ketua Kelompok"), f("leader_photo_url", "Foto Ketua", "image"), f("leader_greeting", "Sambutan Ketua", "textarea"),
    f("email", "Email"), f("phone", "Telepon / WhatsApp"), f("address", "Alamat posko", "textarea"),
    f("instagram_url", "Tautan Instagram", "url"), f("youtube_url", "Tautan YouTube", "url"), f("tiktok_url", "Tautan TikTok", "url"), f("facebook_url", "Tautan Facebook", "url")] },
};
export const findResource = (key: string): Resource | undefined => (Object.hasOwn(RESOURCES, key) ? RESOURCES[key] : undefined);
