export const formatDate = (d: string) =>
  new Intl.DateTimeFormat("id-ID", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(d));
export const slugify = (s: string) =>
  s.toLowerCase().normalize("NFKD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 80) || "konten";
/** Hanya izinkan tautan http(s), agar isian admin tidak bisa menjadi skrip. */
export const safeUrl = (u?: string | null) => (u && /^https?:\/\//i.test(u) ? u : null);
