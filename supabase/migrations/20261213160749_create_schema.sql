-- 1. Користувачі
create table public.profiles (
  id uuid primary key default gen_random_uuid(),
  name text not null check (length(trim(name)) > 0),
  email text not null unique check (length(trim(email)) > 0),
  role text not null default 'user' check (length(trim(role)) > 0 and role in ('user', 'moderator'))
);

-- 2. Проєкти
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null check (length(trim(title)) > 0),
  idea_description text not null check (length(trim(idea_description)) > 0),
  deadline_at timestamptz not null,
  publication_status text not null default 'active' check (length(trim(publication_status)) > 0 and publication_status in ('active', 'hidden'))
);

-- 3. Участь у команді (багато до багатьох)
create table public.team_members (
  project_id uuid not null references public.projects(id) on delete cascade,
  profile_id uuid not null references public.profiles(id) on delete cascade,
  role text not null default 'member' check (length(trim(role)) > 0 and role in ('captain', 'member')),
  primary key (project_id, profile_id)
);

-- 4. Завдання
create table public.tasks (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  assignee_id uuid references public.profiles(id) on delete set null,
  title text not null check (length(trim(title)) > 0),
  description text,
  priority text not null default 'medium' check (length(trim(priority)) > 0 and priority in ('low', 'medium', 'high')),
  status text not null default 'todo' check (length(trim(status)) > 0 and status in ('todo', 'in_progress', 'done'))
);

-- 5. Скарги
create table public.complaints (
  id uuid primary key default gen_random_uuid(),
  project_id uuid not null references public.projects(id) on delete cascade,
  reporter_id uuid not null references public.profiles(id) on delete cascade,
  reason text not null check (length(trim(reason)) > 0),
  description text,
  status text not null default 'new' check (length(trim(status)) > 0 and status in ('new', 'hidden', 'rejected')),
  created_at timestamptz not null default now()
);

-- Увімкнення RLS для всіх таблиць
alter table public.profiles enable row level security;
alter table public.projects enable row level security;
alter table public.team_members enable row level security;
alter table public.tasks enable row level security;
alter table public.complaints enable row level security;

-- Тимчасові політики доступу
-- ТИМЧАСОВО, замінюється в ПР 5
create policy "pr4_temp_all"
  on public.profiles
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- ТИМЧАСОВО, замінюється в ПР 5
create policy "pr4_temp_all"
  on public.projects
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- ТИМЧАСОВО, замінюється в ПР 5
create policy "pr4_temp_all"
  on public.team_members
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- ТИМЧАСОВО, замінюється в ПР 5
create policy "pr4_temp_all"
  on public.tasks
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- ТИМЧАСОВО, замінюється в ПР 5
create policy "pr4_temp_all"
  on public.complaints
  for all
  to anon, authenticated
  using (true)
  with check (true);

-- Надання прав ролям
grant select, insert, update, delete on public.profiles to anon, authenticated, service_role;
grant select, insert, update, delete on public.projects to anon, authenticated, service_role;
grant select, insert, update, delete on public.team_members to anon, authenticated, service_role;
grant select, insert, update, delete on public.tasks to anon, authenticated, service_role;
grant select, insert, update, delete on public.complaints to anon, authenticated, service_role;