create type public.app_role as enum ('super_admin', 'admin_sekolah', 'guru');

-- ========== Tabel ==========
create table public.schools (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 3 and 120),
  npsn text not null unique check (npsn ~ '^[0-9]{8}$'),
  npyp text check (npyp is null or npyp ~ '^[A-Za-z0-9]{4,20}$'),
  address text not null check (char_length(btrim(address)) between 5 and 300),
  contact_name text not null check (char_length(btrim(contact_name)) between 3 and 100),
  admin_email text not null unique check (admin_email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  status text not null default 'aktif' check (status in ('aktif', 'nonaktif')),
  created_at timestamptz not null default now()
);

create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  full_name text not null default '',
  email text not null default '',
  school_id uuid references public.schools(id) on delete set null,
  created_at timestamptz not null default now()
);
create index profiles_school_id_idx on public.profiles (school_id);

create table public.user_roles (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null,
  unique (user_id, role)
);

create table public.teachers (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  user_id uuid unique,
  nip text check (nip is null or nip ~ '^[0-9]{8,18}$'),
  name text not null check (char_length(btrim(name)) between 3 and 100),
  email text check (email is null or email ~* '^[^@\s]+@[^@\s]+\.[^@\s]+$'),
  phone text check (phone is null or phone ~ '^[0-9+][0-9 -]{6,19}$'),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (id, school_id),
  unique (school_id, email)
);

create table public.classes (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  name text not null check (char_length(btrim(name)) between 1 and 50),
  grade text not null check (char_length(btrim(grade)) between 1 and 20),
  academic_year text not null check (academic_year ~ '^[0-9]{4}/[0-9]{4}$'),
  created_at timestamptz not null default now(),
  unique (id, school_id),
  unique (school_id, name, academic_year)
);

create table public.students (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  class_id uuid not null,
  nis text not null check (nis ~ '^[0-9]{4,20}$'),
  name text not null check (char_length(btrim(name)) between 3 and 100),
  gender text not null check (gender in ('L', 'P')),
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  unique (id, school_id),
  unique (school_id, nis),
  foreign key (class_id, school_id) references public.classes (id, school_id) on delete restrict
);
create index students_class_id_idx on public.students (class_id, name);

create table public.schedules (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  class_id uuid not null,
  teacher_id uuid not null,
  day smallint not null check (day between 1 and 7),
  start_time time not null,
  end_time time not null,
  subject text not null check (char_length(btrim(subject)) between 1 and 100),
  created_at timestamptz not null default now(),
  check (end_time > start_time),
  foreign key (class_id, school_id) references public.classes (id, school_id) on delete cascade,
  foreign key (teacher_id, school_id) references public.teachers (id, school_id) on delete cascade
);
create index schedules_school_idx on public.schedules (school_id, day, start_time);
create index schedules_class_idx on public.schedules (class_id);
create index schedules_teacher_idx on public.schedules (teacher_id);

create table public.attendance (
  id uuid primary key default gen_random_uuid(),
  school_id uuid not null references public.schools(id) on delete cascade,
  student_id uuid not null,
  class_id uuid not null,
  date date not null,
  status text not null check (status in ('hadir', 'izin', 'sakit', 'alpa')),
  note text check (note is null or char_length(note) <= 300),
  recorded_by uuid,
  recorded_at timestamptz not null default now(),
  unique (student_id, date),
  foreign key (student_id, school_id) references public.students (id, school_id) on delete cascade,
  foreign key (class_id, school_id) references public.classes (id, school_id) on delete restrict
);
create index attendance_school_date_idx on public.attendance (school_id, date);
create index attendance_class_date_idx on public.attendance (class_id, date);
create index attendance_recent_idx on public.attendance (school_id, recorded_at desc);

-- ========== Hak akses tabel ==========
grant select on public.schools to authenticated;
grant update (name, npsn, npyp, address, contact_name, status) on public.schools to authenticated;
grant all on public.schools to service_role;

grant select on public.profiles to authenticated;
grant all on public.profiles to service_role;

grant select on public.user_roles to authenticated;
grant all on public.user_roles to service_role;

grant select, delete on public.teachers to authenticated;
grant insert (school_id, nip, name, email, phone, is_active) on public.teachers to authenticated;
grant update (nip, name, email, phone, is_active) on public.teachers to authenticated;
grant all on public.teachers to service_role;

grant select, insert, update, delete on public.classes to authenticated;
grant all on public.classes to service_role;
grant select, insert, update, delete on public.students to authenticated;
grant all on public.students to service_role;
grant select, insert, update, delete on public.schedules to authenticated;
grant all on public.schedules to service_role;
grant select, insert, update, delete on public.attendance to authenticated;
grant all on public.attendance to service_role;

alter table public.schools enable row level security;
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.teachers enable row level security;
alter table public.classes enable row level security;
alter table public.students enable row level security;
alter table public.schedules enable row level security;
alter table public.attendance enable row level security;

-- ========== Fungsi bantu ==========
create function public.has_role(_user_id uuid, _role public.app_role)
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.user_roles where user_id = _user_id and role = _role)
$$;

-- Sekolah milik akun, apa pun statusnya.
create function public.my_school_id()
returns uuid language sql stable security definer set search_path = public as $$
  select school_id from public.profiles where id = auth.uid()
$$;

-- Sekolah milik akun, hanya bila sekolah masih aktif.
create function public.current_school_id()
returns uuid language sql stable security definer set search_path = public as $$
  select p.school_id from public.profiles p
  join public.schools s on s.id = p.school_id
  where p.id = auth.uid() and s.status = 'aktif'
$$;

-- Kelas yang diajar oleh guru yang sedang masuk.
create function public.teacher_class_ids()
returns setof uuid language sql stable security definer set search_path = public as $$
  select distinct s.class_id from public.schedules s
  join public.teachers t on t.id = s.teacher_id
  where t.user_id = auth.uid() and t.is_active
$$;

create function public.npsn_available(p_npsn text)
returns boolean language sql stable security definer set search_path = public as $$
  select not exists (select 1 from public.schools where npsn = p_npsn)
$$;

revoke execute on function public.has_role(uuid, public.app_role) from public, anon;
grant execute on function public.has_role(uuid, public.app_role) to authenticated, service_role;
revoke execute on function public.my_school_id() from public, anon;
grant execute on function public.my_school_id() to authenticated, service_role;
revoke execute on function public.current_school_id() from public, anon;
grant execute on function public.current_school_id() to authenticated, service_role;
revoke execute on function public.teacher_class_ids() from public, anon;
grant execute on function public.teacher_class_ids() to authenticated, service_role;
revoke execute on function public.npsn_available(text) from public;
grant execute on function public.npsn_available(text) to anon, authenticated, service_role;

-- ========== Kebijakan ==========
create policy "profil sendiri" on public.profiles for select to authenticated
  using (id = (select auth.uid()));

create policy "peran sendiri" on public.user_roles for select to authenticated
  using (user_id = (select auth.uid()));

create policy "lihat sekolah" on public.schools for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin')) or id = (select public.my_school_id()));
create policy "ubah sekolah" on public.schools for update to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and id = (select public.current_school_id())))
  with check ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and id = (select public.current_school_id())));

create policy "lihat guru" on public.teachers for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
    or (user_id = (select auth.uid()) and school_id = (select public.current_school_id())));
create policy "tambah guru" on public.teachers for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "ubah guru" on public.teachers for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "hapus guru" on public.teachers for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));

create policy "lihat kelas" on public.classes for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
    or (school_id = (select public.current_school_id()) and id in (select public.teacher_class_ids())));
create policy "tambah kelas" on public.classes for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "ubah kelas" on public.classes for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "hapus kelas" on public.classes for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));

create policy "lihat siswa" on public.students for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
    or (school_id = (select public.current_school_id()) and class_id in (select public.teacher_class_ids())));
create policy "tambah siswa" on public.students for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "ubah siswa" on public.students for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "hapus siswa" on public.students for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));

create policy "lihat jadwal" on public.schedules for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
    or (school_id = (select public.current_school_id())
        and teacher_id in (select t.id from public.teachers t where t.user_id = (select auth.uid()))));
create policy "tambah jadwal" on public.schedules for insert to authenticated
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "ubah jadwal" on public.schedules for update to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
  with check ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));
create policy "hapus jadwal" on public.schedules for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));

create policy "lihat absensi" on public.attendance for select to authenticated
  using ((select public.has_role((select auth.uid()), 'super_admin'))
    or ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()))
    or (school_id = (select public.current_school_id()) and class_id in (select public.teacher_class_ids())));
create policy "catat absensi" on public.attendance for insert to authenticated
  with check (school_id = (select public.current_school_id()) and (
    (select public.has_role((select auth.uid()), 'admin_sekolah'))
    or ((select public.has_role((select auth.uid()), 'guru')) and class_id in (select public.teacher_class_ids()))));
create policy "ubah absensi" on public.attendance for update to authenticated
  using (school_id = (select public.current_school_id()) and (
    (select public.has_role((select auth.uid()), 'admin_sekolah'))
    or ((select public.has_role((select auth.uid()), 'guru')) and class_id in (select public.teacher_class_ids()))))
  with check (school_id = (select public.current_school_id()) and (
    (select public.has_role((select auth.uid()), 'admin_sekolah'))
    or ((select public.has_role((select auth.uid()), 'guru')) and class_id in (select public.teacher_class_ids()))));
create policy "hapus absensi" on public.attendance for delete to authenticated
  using ((select public.has_role((select auth.uid()), 'admin_sekolah')) and school_id = (select public.current_school_id()));

-- ========== Pemicu ==========
-- Hanya Super Admin yang boleh mengubah status akun sekolah.
create function public.schools_guard()
returns trigger language plpgsql security definer set search_path = public as $$
begin
  if auth.uid() is not null and not public.has_role(auth.uid(), 'super_admin')
     and new.status is distinct from old.status then
    raise exception 'Hanya Super Admin yang dapat mengubah status sekolah';
  end if;
  new.admin_email := old.admin_email;
  new.created_at := old.created_at;
  return new;
end $$;
create trigger schools_guard before update on public.schools
  for each row execute function public.schools_guard();

-- Sekolah dan kelas absensi selalu diambil dari data siswa; pencatat diisi otomatis.
create function public.attendance_before_write()
returns trigger language plpgsql security definer set search_path = public as $$
declare s record;
begin
  if tg_op = 'UPDATE' then
    new.student_id := old.student_id;
    new.class_id := old.class_id;
    new.school_id := old.school_id;
    new.date := old.date;
  else
    select school_id, class_id into s from public.students where id = new.student_id;
    if not found then raise exception 'Siswa tidak ditemukan'; end if;
    new.school_id := s.school_id;
    new.class_id := s.class_id;
    if new.date > (now() at time zone 'Asia/Jayapura')::date then
      raise exception 'Tanggal absensi tidak boleh di masa depan';
    end if;
  end if;
  new.recorded_by := coalesce(auth.uid(), new.recorded_by);
  new.recorded_at := now();
  return new;
end $$;
create trigger attendance_before_write before insert or update on public.attendance
  for each row execute function public.attendance_before_write();

-- Akun baru: buat profil; bila mendaftarkan sekolah, buat sekolah dan peran Admin Sekolah.
create function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = public as $$
declare
  meta jsonb := coalesce(new.raw_user_meta_data, '{}'::jsonb);
  v_name text := btrim(coalesce(meta->>'full_name', ''));
  v_school uuid;
begin
  if btrim(coalesce(meta->>'school_name', '')) <> '' then
    insert into public.schools (name, npsn, npyp, address, contact_name, admin_email)
    values (btrim(meta->>'school_name'), btrim(coalesce(meta->>'npsn', '')),
            nullif(btrim(coalesce(meta->>'npyp', '')), ''), btrim(coalesce(meta->>'address', '')),
            v_name, lower(new.email))
    returning id into v_school;
    insert into public.profiles (id, full_name, email, school_id)
    values (new.id, v_name, lower(new.email), v_school);
    insert into public.user_roles (user_id, role) values (new.id, 'admin_sekolah');
  else
    insert into public.profiles (id, full_name, email)
    values (new.id, v_name, lower(coalesce(new.email, '')));
  end if;
  return new;
end $$;
create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

revoke execute on function public.schools_guard() from public, anon, authenticated;
revoke execute on function public.attendance_before_write() from public, anon, authenticated;
revoke execute on function public.handle_new_user() from public, anon, authenticated;

-- ========== Rekap (mengikuti hak akses pemanggil) ==========
create function public.attendance_daily(p_from date, p_to date, p_class uuid default null)
returns table (day date, hadir bigint, izin bigint, sakit bigint, alpa bigint)
language sql stable security invoker set search_path = public as $$
  select a.date,
    count(*) filter (where a.status = 'hadir'),
    count(*) filter (where a.status = 'izin'),
    count(*) filter (where a.status = 'sakit'),
    count(*) filter (where a.status = 'alpa')
  from public.attendance a
  where a.date between p_from and p_to and (p_class is null or a.class_id = p_class)
  group by a.date order by a.date
$$;

create function public.attendance_recap(p_from date, p_to date, p_class uuid)
returns table (student_id uuid, nis text, name text, class_name text,
               hadir bigint, izin bigint, sakit bigint, alpa bigint)
language sql stable security invoker set search_path = public as $$
  select s.id, s.nis, s.name, c.name,
    count(a.id) filter (where a.status = 'hadir'),
    count(a.id) filter (where a.status = 'izin'),
    count(a.id) filter (where a.status = 'sakit'),
    count(a.id) filter (where a.status = 'alpa')
  from public.students s
  join public.classes c on c.id = s.class_id
  left join public.attendance a on a.student_id = s.id and a.date between p_from and p_to
  where s.class_id = p_class
  group by s.id, s.nis, s.name, c.name
  order by s.name
$$;

create function public.school_overview(p_from date, p_to date)
returns table (school_id uuid, name text, npsn text, npyp text, contact_name text, admin_email text,
               status text, created_at timestamptz, teachers bigint, students bigint, classes bigint,
               hadir bigint, recorded bigint)
language sql stable security invoker set search_path = public as $$
  select sc.id, sc.name, sc.npsn, sc.npyp, sc.contact_name, sc.admin_email, sc.status, sc.created_at,
    (select count(*) from public.teachers t where t.school_id = sc.id),
    (select count(*) from public.students st where st.school_id = sc.id),
    (select count(*) from public.classes c where c.school_id = sc.id),
    (select count(*) from public.attendance a where a.school_id = sc.id and a.date between p_from and p_to and a.status = 'hadir'),
    (select count(*) from public.attendance a where a.school_id = sc.id and a.date between p_from and p_to)
  from public.schools sc
  order by sc.created_at desc
$$;

revoke execute on function public.attendance_daily(date, date, uuid) from public, anon;
grant execute on function public.attendance_daily(date, date, uuid) to authenticated, service_role;
revoke execute on function public.attendance_recap(date, date, uuid) from public, anon;
grant execute on function public.attendance_recap(date, date, uuid) to authenticated, service_role;
revoke execute on function public.school_overview(date, date) from public, anon;
grant execute on function public.school_overview(date, date) to authenticated, service_role;