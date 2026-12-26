export type Member = { id: string; name: string; position: string; study_program: string | null; bio: string | null; photo_url: string | null };
export type Program = { id: string; title: string; slug: string; category: string; status: string; summary: string | null; description: string | null; image_url: string | null; document_url: string | null; updated_at: string; members?: { name: string } | null };
export type Activity = { id: string; program_id: string | null; title: string; activity_date: string; location: string | null; description: string | null; image_url: string | null; updated_at: string };
export type Article = { id: string; title: string; slug: string; category: string; excerpt: string | null; content: string; thumbnail_url: string | null; published_at: string; updated_at: string };
export type Media = { id: string; title: string; category: string; media_type: "foto" | "video"; media_url: string };
export type Settings = Partial<Record<
  "hero_description" | "hero_image_url" | "history" | "vision" | "mission" | "goals" |
  "dpl_name" | "dpl_photo_url" | "dpl_profile" | "dpl_greeting" |
  "village_head_name" | "village_head_photo_url" | "village_head_greeting" |
  "leader_name" | "leader_photo_url" | "leader_greeting" |
  "email" | "phone" | "address" | "instagram_url" | "youtube_url" | "tiktok_url" | "facebook_url", string | null>>;
export type Village = Partial<Record<"history" | "geography" | "potential" | "social" | "economy" | "education" | "religion" | "image_url" | "map_query", string | null>>;
