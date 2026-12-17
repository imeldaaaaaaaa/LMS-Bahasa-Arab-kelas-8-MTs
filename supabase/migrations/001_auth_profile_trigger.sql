-- Jalankan sekali di Supabase SQL Editor sebelum mencoba pendaftaran guru.
-- Membuat baris profiles otomatis setiap kali akun Auth baru dibuat.
-- Pendaftaran publik sebagai guru memang diizinkan sesuai alur LMS yang diminta.

create or replace function public.handle_new_auth_user()
returns trigger
language plpgsql
security definer
set search_path = public
as $$
declare
  requested_role text;
  safe_role text;
  display_name text;
begin
  requested_role := coalesce(new.raw_user_meta_data ->> 'role', 'student');
  safe_role := case when requested_role = 'teacher' then 'teacher' else 'student' end;
  display_name := coalesce(
    nullif(trim(new.raw_user_meta_data ->> 'full_name'), ''),
    nullif(split_part(coalesce(new.email, ''), '@', 1), ''),
    'Pengguna LMS'
  );

  insert into public.profiles (id, role, full_name)
  values (new.id, safe_role, display_name)
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created_profile on auth.users;
create trigger on_auth_user_created_profile
after insert on auth.users
for each row execute procedure public.handle_new_auth_user();

-- Fungsi trigger dijalankan oleh pemiliknya agar tidak memerlukan izin INSERT
-- profiles dari browser. Jangan memberikan service_role key ke frontend.
revoke all on function public.handle_new_auth_user() from public, anon, authenticated;
