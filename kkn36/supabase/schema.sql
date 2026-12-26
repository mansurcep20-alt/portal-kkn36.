-- Portal KKN Kelompok 36 Desa Cihaur. Jalankan seluruh file ini di Supabase > SQL Editor.
-- Aman dijalankan ulang: data yang sudah ada tidak dihapus.

create table if not exists public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text,
  role text not null default 'viewer' check (role in ('admin','viewer')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.members (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  position text not null default 'Anggota',
  study_program text,
  bio text,
  photo_url text,
  sort_order int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.programs (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null check (category in ('Pendidikan','Keagamaan','Sosial dan Kemasyarakatan','Ekonomi Kreatif','Kesehatan','Lingkungan','Teknologi dan Digitalisasi')),
  status text not null default 'Direncanakan' check (status in ('Direncanakan','Berlangsung','Selesai')),
  summary text,
  description text,
  image_url text,
  document_url text,
  pic_member_id uuid references public.members(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.programs(id) on delete set null,
  title text not null,
  activity_date date not null default current_date,
  location text,
  description text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  author_id uuid references public.profiles(id) on delete set null default auth.uid(),
  title text not null,
  slug text not null unique,
  category text not null default 'Berita' check (category in ('Berita','Pengumuman','Artikel','Liputan Kegiatan')),
  excerpt text,
  content text not null,
  thumbnail_url text,
  is_published boolean not null default false,
  published_at date not null default current_date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.galleries (
  id uuid primary key default gen_random_uuid(),
  program_id uuid references public.programs(id) on delete set null,
  activity_id uuid references public.activities(id) on delete set null,
  title text not null,
  category text not null check (category in ('Kegiatan Harian','Program Kerja','Keagamaan','Pendidikan','Sosial Masyarakat','Dokumentasi Penutupan')),
  media_type text not null default 'foto' check (media_type in ('foto','video')),
  media_url text not null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.village_profiles (
  id int primary key default 1 check (id = 1),
  history text, geography text, potential text, social text, economy text, education text, religion text,
  image_url text,
  map_query text not null default 'Desa Cihaur, Manonjaya, Tasikmalaya',
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- Angka tambahan yang diisi admin (mis. jumlah dusun). Jumlah anggota, program, dst. dihitung otomatis.
create table if not exists public.statistics (
  id uuid primary key default gen_random_uuid(),
  label text not null,
  value int not null check (value >= 0),
  sort_order int not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.site_settings (
  id int primary key default 1 check (id = 1),
  hero_description text, hero_image_url text,
  history text, vision text, mission text, goals text,
  dpl_name text, dpl_photo_url text, dpl_profile text, dpl_greeting text,
  village_head_name text, village_head_photo_url text, village_head_greeting text,
  leader_name text, leader_photo_url text, leader_greeting text,
  email text, phone text, address text,
  instagram_url text, youtube_url text, tiktok_url text, facebook_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists activities_program_idx on public.activities(program_id);
create index if not exists galleries_program_idx on public.galleries(program_id);
create index if not exists articles_published_idx on public.articles(is_published, published_at desc);

insert into public.site_settings (id, hero_description, dpl_name, leader_name, address)
values (1,
  'Kelompok 36 Universitas Islam KH. Ruhiat Cipasung mengabdi bersama masyarakat Desa Cihaur melalui program pendidikan, keagamaan, sosial, dan pemberdayaan.',
  'Dr. Hj. Euis Dewi Wijayanti, M.Pd', 'Rizki Abdul Fatah',
  'Desa Cihaur, Kecamatan Manonjaya, Kabupaten Tasikmalaya, Jawa Barat')
on conflict (id) do nothing;
insert into public.village_profiles (id) values (1) on conflict (id) do nothing;
insert into public.members (name, position, sort_order)
select v.* from (values ('Rizki Abdul Fatah','Ketua Kelompok',1), ('Cep Mansur','PDD',10)) v(name,position,sort_order)
where not exists (select 1 from public.members);

-- updated_at otomatis
create or replace function public.set_updated_at() returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

-- Setiap akun baru otomatis punya profil "viewer" (tidak bisa mengubah apa pun)
create or replace function public.handle_new_user() returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name) values (new.id, new.email) on conflict (id) do nothing;
  return new;
end $$;
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created after insert on auth.users for each row execute function public.handle_new_user();

create or replace function public.is_admin() returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles where id = auth.uid() and role = 'admin')
$$;

do $$
declare t text;
begin
  foreach t in array array['profiles','members','programs','activities','articles','galleries','village_profiles','statistics','site_settings'] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('drop trigger if exists set_updated_at on public.%I', t);
    execute format('create trigger set_updated_at before update on public.%I for each row execute function public.set_updated_at()', t);
    execute format('drop policy if exists "admin_all" on public.%I', t);
    execute format('create policy "admin_all" on public.%I for all to authenticated using (public.is_admin()) with check (public.is_admin())', t);
    execute format('grant select on public.%I to anon, authenticated', t);
    execute format('grant insert, update, delete on public.%I to authenticated', t);
    if t not in ('profiles','articles') then
      execute format('drop policy if exists "public_read" on public.%I', t);
      execute format('create policy "public_read" on public.%I for select to anon, authenticated using (true)', t);
    end if;
  end loop;
end $$;

drop policy if exists "public_read" on public.articles;
create policy "public_read" on public.articles for select to anon, authenticated using (is_published);
drop policy if exists "read_own" on public.profiles;
create policy "read_own" on public.profiles for select to authenticated using (id = auth.uid());

-- Storage: bucket publik untuk dibaca, hanya admin yang boleh menulis
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('media','media', true, 20971520, array['image/jpeg','image/png','image/webp','video/mp4','application/pdf'])
on conflict (id) do update set public = true, file_size_limit = excluded.file_size_limit, allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "media_admin_all" on storage.objects;
create policy "media_admin_all" on storage.objects for all to authenticated
  using (bucket_id = 'media' and public.is_admin()) with check (bucket_id = 'media' and public.is_admin());
