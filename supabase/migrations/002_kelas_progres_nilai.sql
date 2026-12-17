-- Tahap 3: kelas, progres siswa, dan nilai siswa.
-- Jalankan SEKALI di Supabase SQL Editor (setelah 001_auth_profile_trigger.sql).
-- Aman dijalankan ulang (memakai "if not exists" dan "drop policy if exists").
--
-- Prasyarat di dashboard Supabase:
--   Authentication -> Sign In / Providers -> aktifkan "Allow anonymous sign-ins".
--   (Siswa masuk dengan nama + kode kelas tanpa email.)

-- ---------------------------------------------------------------------------
-- 0. Pengaman tabel profiles (peran guru TIDAK boleh diubah dari browser)
-- ---------------------------------------------------------------------------
alter table public.profiles enable row level security;
drop policy if exists "profiles_select_own" on public.profiles;
create policy "profiles_select_own" on public.profiles
  for select to authenticated using (id = auth.uid());
revoke insert, update, delete on public.profiles from anon, authenticated;

create or replace function public.is_teacher()
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.profiles p
    where p.id = auth.uid() and p.role in ('teacher', 'admin')
  );
$$;
revoke all on function public.is_teacher() from public, anon;
grant execute on function public.is_teacher() to authenticated;

-- ---------------------------------------------------------------------------
-- 1. Kode kelas
-- ---------------------------------------------------------------------------
create or replace function public.generate_join_code()
returns text
language plpgsql volatile
as $$
declare
  alphabet constant text := 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  code text;
  i int;
begin
  loop
    code := '';
    for i in 1..6 loop
      code := code || substr(alphabet, 1 + floor(random() * length(alphabet))::int, 1);
    end loop;
    exit when not exists (select 1 from public.classes where join_code = code);
  end loop;
  return code;
end;
$$;

-- ---------------------------------------------------------------------------
-- 2. Tabel
-- ---------------------------------------------------------------------------
create table if not exists public.classes (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 60),
  join_code text not null unique default public.generate_join_code(),
  created_at timestamptz not null default now()
);

create table if not exists public.class_students (
  id uuid primary key default gen_random_uuid(),
  class_id uuid not null references public.classes (id) on delete cascade,
  student_id uuid not null references auth.users (id) on delete cascade,
  student_name text not null check (char_length(btrim(student_name)) between 1 and 40),
  joined_at timestamptz not null default now(),
  unique (class_id, student_id)
);
create index if not exists class_students_student_idx on public.class_students (student_id);

create table if not exists public.student_progress (
  student_id uuid primary key references auth.users (id) on delete cascade,
  xp integer not null default 0 check (xp >= 0),
  streak_days integer not null default 0 check (streak_days >= 0),
  last_study_date date,
  completed_sections jsonb not null default '{}'::jsonb,
  reflections jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

create table if not exists public.quiz_results (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  unit_id text not null,
  unit_title text,
  kind text not null check (kind in ('latihan', 'istima')),
  set_no integer,
  score integer not null check (score >= 0),
  total integer not null check (total > 0),
  created_at timestamptz not null default now(),
  check (score <= total)
);
create index if not exists quiz_results_student_idx on public.quiz_results (student_id, created_at desc);

-- ---------------------------------------------------------------------------
-- 3. Row Level Security
-- ---------------------------------------------------------------------------
alter table public.classes enable row level security;
alter table public.class_students enable row level security;
alter table public.student_progress enable row level security;
alter table public.quiz_results enable row level security;

-- Guru hanya melihat/mengelola kelas miliknya sendiri.
drop policy if exists "classes_teacher_all" on public.classes;
create policy "classes_teacher_all" on public.classes
  for all to authenticated
  using (teacher_id = auth.uid() and public.is_teacher())
  with check (teacher_id = auth.uid() and public.is_teacher());

-- Daftar siswa: guru pemilik kelas dapat melihat/menghapus; siswa melihat/keluar dari barisnya sendiri.
-- (Penambahan siswa hanya lewat fungsi join_class, bukan INSERT langsung.)
drop policy if exists "class_students_select" on public.class_students;
create policy "class_students_select" on public.class_students
  for select to authenticated
  using (
    student_id = auth.uid()
    or exists (select 1 from public.classes c where c.id = class_students.class_id and c.teacher_id = auth.uid())
  );
drop policy if exists "class_students_delete" on public.class_students;
create policy "class_students_delete" on public.class_students
  for delete to authenticated
  using (
    student_id = auth.uid()
    or exists (select 1 from public.classes c where c.id = class_students.class_id and c.teacher_id = auth.uid())
  );

-- Progres: siswa menulis miliknya; guru membaca siswa di kelas miliknya.
drop policy if exists "progress_select" on public.student_progress;
create policy "progress_select" on public.student_progress
  for select to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.class_students cs
      join public.classes c on c.id = cs.class_id
      where cs.student_id = student_progress.student_id and c.teacher_id = auth.uid()
    )
  );
drop policy if exists "progress_insert_own" on public.student_progress;
create policy "progress_insert_own" on public.student_progress
  for insert to authenticated
  with check (
    student_id = auth.uid()
    and exists (select 1 from public.class_students cs where cs.student_id = auth.uid())
  );
drop policy if exists "progress_update_own" on public.student_progress;
create policy "progress_update_own" on public.student_progress
  for update to authenticated
  using (student_id = auth.uid())
  with check (student_id = auth.uid());

-- Nilai: siswa menambah miliknya; guru membaca siswa di kelas miliknya.
drop policy if exists "results_select" on public.quiz_results;
create policy "results_select" on public.quiz_results
  for select to authenticated
  using (
    student_id = auth.uid()
    or exists (
      select 1 from public.class_students cs
      join public.classes c on c.id = cs.class_id
      where cs.student_id = quiz_results.student_id and c.teacher_id = auth.uid()
    )
  );
drop policy if exists "results_insert_own" on public.quiz_results;
create policy "results_insert_own" on public.quiz_results
  for insert to authenticated
  with check (
    student_id = auth.uid()
    and exists (select 1 from public.class_students cs where cs.student_id = auth.uid())
  );

-- ---------------------------------------------------------------------------
-- 4. Siswa bergabung ke kelas dengan kode (satu-satunya jalan menambah siswa)
-- ---------------------------------------------------------------------------
create or replace function public.join_class(p_code text, p_name text)
returns table (joined_class_id uuid, joined_class_name text)
language plpgsql
security definer
set search_path = public
as $$
declare
  c public.classes;
  nm text := left(btrim(coalesce(p_name, '')), 40);
begin
  if auth.uid() is null then
    raise exception 'Sesi belum aktif. Muat ulang halaman lalu coba lagi.';
  end if;
  if nm = '' then
    raise exception 'Nama wajib diisi.';
  end if;
  select * into c from public.classes where join_code = upper(btrim(coalesce(p_code, '')));
  if not found then
    raise exception 'Kode kelas tidak ditemukan.';
  end if;
  insert into public.class_students (class_id, student_id, student_name)
  values (c.id, auth.uid(), nm)
  on conflict on constraint class_students_class_id_student_id_key do update set student_name = excluded.student_name;
  return query select c.id, c.name;
end;
$$;
revoke all on function public.join_class(text, text) from public, anon;
grant execute on function public.join_class(text, text) to authenticated;
