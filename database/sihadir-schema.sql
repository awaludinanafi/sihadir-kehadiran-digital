-- =====================================================================
-- SIHADIR — struktur database untuk proyek Supabase milik sendiri
-- Jalankan SEKALI di Supabase Dashboard → SQL Editor → New query → Run.
-- =====================================================================

-- ---------- Tipe ----------
create type public.app_role as enum ('super_admin', 'admin_sekolah', 'guru', 'siswa');
create type public.attendance_status as enum ('hadir', 'izin', 'sakit', 'alpa');

-- ---------- Tabel ----------
create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 3 and 120),
  level text not null,
  npsn text check (npsn is null or npsn ~ '^[0-9]{8}$'),
  address text,
  principal_name text,
  academic_year text,
  start_time time,
  status text not null default 'aktif' check (status in ('aktif', 'nonaktif')),
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  school_id uuid references public.schools (id) on delete set null,
  created_at timestamptz not null default now()
);

-- Peran disimpan terpisah dari profil agar pengguna tidak bisa menaikkan haknya sendiri.
create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users (id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);

create table public.teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  user_id uuid unique references auth.users (id) on delete set null,
  full_name text not null,
  employee_number text,
  email text,
  subject text,
  status text not null default 'aktif' check (status in ('aktif', 'nonaktif')),
  created_at timestamptz not null default now()
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  name text not null,
  grade text,
  homeroom_teacher_id uuid references public.teachers (id) on delete set null,
  created_at timestamptz not null default now(),
  unique (school_id, name)
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  user_id uuid unique references auth.users (id) on delete set null,
  class_id uuid references public.classes (id) on delete set null,
  nis text not null,
  full_name text not null,
  gender text check (gender in ('L', 'P')),
  email text,
  status text not null default 'aktif' check (status in ('aktif', 'nonaktif')),
  created_at timestamptz not null default now(),
  unique (school_id, nis)
);

create table public.schedules (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  class_id uuid not null references public.classes (id) on delete cascade,
  teacher_id uuid references public.teachers (id) on delete set null,
  subject text not null,
  day_of_week smallint not null check (day_of_week between 1 and 7), -- 1 = Senin
  start_time time not null,
  end_time time not null,
  created_at timestamptz not null default now()
);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools (id) on delete cascade,
  student_id uuid not null references public.students (id) on delete cascade,
  class_id uuid references public.classes (id) on delete set null,
  schedule_id uuid references public.schedules (id) on delete set null,
  date date not null default current_date,
  status public.attendance_status not null,
  note text check (note is null or char_length(note) <= 500),
  recorded_by uuid references auth.users (id) on delete set null,
  created_at timestamptz not null default now(),
  unique nulls not distinct (student_id, date, schedule_id)
);

create index on public.profiles (school_id);
create index on public.teachers (school_id);
create index on public.classes (school_id);
create index on public.students (school_id, class_id);
create index on public.schedules (school_id, class_id);
create index on public.attendance (school_id, date);
create index on public.attendance (student_id, date);

-- ---------- Fungsi bantu (security definer agar kebijakan tidak rekursif) ----------
create or replace function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

create or replace function public.current_school_id()
returns uuid language sql stable security definer set search_path = public as $$
  select school_id from public.profiles where id = auth.uid()
$$;

create or replace function public.is_school_admin(_school_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select _school_id is not null
     and _school_id = public.current_school_id()
     and public.has_role(auth.uid(), 'admin_sekolah')
$$;

create or replace function public.is_school_staff(_school_id uuid)
returns boolean language sql stable security definer set search_path = public as $$
  select _school_id is not null
     and _school_id = public.current_school_id()
     and (public.has_role(auth.uid(), 'admin_sekolah') or public.has_role(auth.uid(), 'guru'))
$$;

-- ---------- Hak akses dasar ----------
revoke all on public.schools, public.profiles, public.user_roles, public.teachers,
  public.classes, public.students, public.schedules, public.attendance from anon;

grant select, insert, update, delete on public.schools, public.teachers, public.classes,
  public.students, public.schedules, public.attendance to authenticated;
grant select on public.profiles, public.user_roles to authenticated;
-- Pengguna hanya boleh mengubah nama sendiri; school_id tidak bisa diubah dari aplikasi.
grant update (full_name) on public.profiles to authenticated;
grant insert, update, delete on public.user_roles to authenticated; -- dibatasi kebijakan: hanya super admin
grant all on all tables in schema public to service_role;

alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.students enable row level security;
alter table public.schedules enable row level security;
alter table public.attendance enable row level security;

-- ---------- Kebijakan ----------
-- Sekolah
create policy "Anggota melihat sekolahnya" on public.schools for select to authenticated
  using (id = public.current_school_id() or public.has_role(auth.uid(), 'super_admin'));
create policy "Admin sekolah mengubah sekolahnya" on public.schools for update to authenticated
  using (public.is_school_admin(id)) with check (public.is_school_admin(id));
create policy "Super admin mengelola sekolah" on public.schools for all to authenticated
  using (public.has_role(auth.uid(), 'super_admin'))
  with check (public.has_role(auth.uid(), 'super_admin'));

-- Profil
create policy "Pengguna melihat profilnya" on public.profiles for select to authenticated
  using (id = auth.uid() or public.is_school_admin(school_id)
         or public.has_role(auth.uid(), 'super_admin'));
create policy "Pengguna mengubah profilnya" on public.profiles for update to authenticated
  using (id = auth.uid()) with check (id = auth.uid());

-- Peran
create policy "Pengguna melihat perannya" on public.user_roles for select to authenticated
  using (user_id = auth.uid() or public.has_role(auth.uid(), 'super_admin'));
create policy "Super admin mengelola peran" on public.user_roles for all to authenticated
  using (public.has_role(auth.uid(), 'super_admin'))
  with check (public.has_role(auth.uid(), 'super_admin'));

-- Guru
create policy "Staf melihat guru" on public.teachers for select to authenticated
  using (public.is_school_staff(school_id) or user_id = auth.uid()
         or public.has_role(auth.uid(), 'super_admin'));
create policy "Admin sekolah mengelola guru" on public.teachers for all to authenticated
  using (public.is_school_admin(school_id)) with check (public.is_school_admin(school_id));

-- Kelas
create policy "Anggota melihat kelas" on public.classes for select to authenticated
  using (school_id = public.current_school_id() or public.has_role(auth.uid(), 'super_admin'));
create policy "Admin sekolah mengelola kelas" on public.classes for all to authenticated
  using (public.is_school_admin(school_id)) with check (public.is_school_admin(school_id));

-- Siswa
create policy "Staf melihat siswa" on public.students for select to authenticated
  using (public.is_school_staff(school_id) or user_id = auth.uid()
         or public.has_role(auth.uid(), 'super_admin'));
create policy "Admin sekolah mengelola siswa" on public.students for all to authenticated
  using (public.is_school_admin(school_id)) with check (public.is_school_admin(school_id));

-- Jadwal (siswa membaca jadwal lewat fungsi school_schedule di bawah)
create policy "Staf melihat jadwal" on public.schedules for select to authenticated
  using (public.is_school_staff(school_id) or public.has_role(auth.uid(), 'super_admin'));
create policy "Admin sekolah mengelola jadwal" on public.schedules for all to authenticated
  using (public.is_school_admin(school_id)) with check (public.is_school_admin(school_id));

-- Absensi
create policy "Staf dan siswa melihat absensi" on public.attendance for select to authenticated
  using (public.is_school_staff(school_id)
         or student_id in (select id from public.students where user_id = auth.uid())
         or public.has_role(auth.uid(), 'super_admin'));
create policy "Staf mencatat absensi" on public.attendance for insert to authenticated
  with check (public.is_school_staff(school_id));
create policy "Staf mengubah absensi" on public.attendance for update to authenticated
  using (public.is_school_staff(school_id)) with check (public.is_school_staff(school_id));
create policy "Admin sekolah menghapus absensi" on public.attendance for delete to authenticated
  using (public.is_school_admin(school_id));

-- ---------- Fungsi baca ----------
-- Jadwal sekolah sendiri beserta nama guru (tanpa membuka email guru kepada siswa).
create or replace function public.school_schedule()
returns table (
  id uuid, class_id uuid, class_name text, subject text, day_of_week smallint,
  start_time time, end_time time, teacher_name text, teacher_user_id uuid
) language sql stable security definer set search_path = public as $$
  select s.id, s.class_id, c.name, s.subject, s.day_of_week, s.start_time, s.end_time,
         t.full_name, t.user_id
  from public.schedules s
  join public.classes c on c.id = s.class_id
  left join public.teachers t on t.id = s.teacher_id
  where s.school_id = public.current_school_id()
  order by s.day_of_week, s.start_time
$$;

-- Tiga fungsi berikut berjalan dengan hak pemanggil, jadi tetap dibatasi kebijakan di atas.
create or replace function public.attendance_daily(_from date, _to date)
returns table (day date, hadir bigint, izin bigint, sakit bigint, alpa bigint)
language sql stable security invoker set search_path = public as $$
  select a.date,
         count(*) filter (where a.status = 'hadir'),
         count(*) filter (where a.status = 'izin'),
         count(*) filter (where a.status = 'sakit'),
         count(*) filter (where a.status = 'alpa')
  from public.attendance a
  where a.date between _from and _to
  group by a.date order by a.date
$$;

create or replace function public.attendance_recap_by_student(_from date, _to date)
returns table (student_id uuid, full_name text, class_name text,
               hadir bigint, izin bigint, sakit bigint, alpa bigint)
language sql stable security invoker set search_path = public as $$
  select st.id, st.full_name, c.name,
         count(*) filter (where a.status = 'hadir'),
         count(*) filter (where a.status = 'izin'),
         count(*) filter (where a.status = 'sakit'),
         count(*) filter (where a.status = 'alpa')
  from public.attendance a
  join public.students st on st.id = a.student_id
  left join public.classes c on c.id = st.class_id
  where a.date between _from and _to
  group by st.id, st.full_name, c.name
  order by c.name nulls last, st.full_name
$$;

create or replace function public.attendance_recap_by_school(_from date, _to date)
returns table (school_id uuid, school_name text,
               hadir bigint, izin bigint, sakit bigint, alpa bigint)
language sql stable security invoker set search_path = public as $$
  select sc.id, sc.name,
         count(*) filter (where a.status = 'hadir'),
         count(*) filter (where a.status = 'izin'),
         count(*) filter (where a.status = 'sakit'),
         count(*) filter (where a.status = 'alpa')
  from public.attendance a
  join public.schools sc on sc.id = a.school_id
  where a.date between _from and _to
  group by sc.id, sc.name order by sc.name
$$;

-- ---------- Akun baru ----------
-- Setiap akun baru mendapat profil. Jika pendaftaran berasal dari halaman
-- "Daftar Sekolah", sekolah dibuat dan pendaftar menjadi Admin Sekolah-nya.
create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  _meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  _school_name text := btrim(coalesce(_meta ->> 'school_name', ''));
  _npsn text := nullif(btrim(coalesce(_meta ->> 'npsn', '')), '');
  _school_id uuid;
begin
  if char_length(_school_name) between 3 and 120 then
    if _npsn is not null and _npsn !~ '^[0-9]{8}$' then
      _npsn := null;
    end if;
    insert into public.schools (name, level, npsn)
    values (_school_name, left(coalesce(nullif(btrim(_meta ->> 'level'), ''), 'Lainnya'), 40), _npsn)
    returning id into _school_id;
  end if;

  insert into public.profiles (id, full_name, email, school_id)
  values (new.id, left(btrim(coalesce(_meta ->> 'full_name', '')), 100),
          coalesce(new.email, ''), _school_id);

  if _school_id is not null then
    insert into public.user_roles (user_id, role) values (new.id, 'admin_sekolah');
  end if;
  return new;
end $$;

create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- ---------- Hak menjalankan fungsi ----------
do $$
begin
  if exists (
    select 1 from pg_policies
    where roles && array['public', 'anon']::name[]
      and concat(qual, ' ', with_check) ~ '(has_role|is_school_admin|is_school_staff|current_school_id)\('
  ) then
    raise exception 'Ada kebijakan untuk anon yang memanggil fungsi peran; batasi ke authenticated.';
  end if;
end $$;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
revoke execute on function public.current_school_id() from public, anon;
revoke execute on function public.is_school_admin(uuid) from public, anon;
revoke execute on function public.is_school_staff(uuid) from public, anon;
revoke execute on function public.school_schedule() from public, anon;
revoke execute on function public.attendance_daily(date, date) from public, anon;
revoke execute on function public.attendance_recap_by_student(date, date) from public, anon;
revoke execute on function public.attendance_recap_by_school(date, date) from public, anon;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
grant execute on function public.current_school_id() to authenticated, service_role;
grant execute on function public.is_school_admin(uuid) to authenticated, service_role;
grant execute on function public.is_school_staff(uuid) to authenticated, service_role;
grant execute on function public.school_schedule() to authenticated, service_role;
grant execute on function public.attendance_daily(date, date) to authenticated, service_role;
grant execute on function public.attendance_recap_by_student(date, date) to authenticated, service_role;
grant execute on function public.attendance_recap_by_school(date, date) to authenticated, service_role;

-- =====================================================================
-- SETELAH skrip ini berhasil: jadikan akun Anda Super Admin.
-- 1) Buat akun di Authentication → Users → Add user (centang Auto Confirm).
-- 2) Jalankan baris di bawah dengan email akun tersebut:
--
--   insert into public.user_roles (user_id, role)
--   select id, 'super_admin' from auth.users where email = 'GANTI_DENGAN_EMAIL_ANDA';
-- =====================================================================
