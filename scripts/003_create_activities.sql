-- Activities created by teachers (missions for students)
create table if not exists public.activities (
  id uuid primary key default gen_random_uuid(),
  teacher_id uuid not null references public.profiles(id) on delete cascade,
  title text not null,
  description text not null default '',
  xp_reward integer not null default 10,
  coins_reward integer not null default 5,
  deadline timestamptz,
  created_at timestamptz not null default now()
);

alter table public.activities enable row level security;

-- All authenticated users can read activities
create policy "activities_select_all" on public.activities
  for select using (auth.uid() is not null);

-- Teachers can insert their own activities
create policy "activities_insert_teacher" on public.activities
  for insert with check (auth.uid() = teacher_id);

-- Teachers can update their own activities
create policy "activities_update_teacher" on public.activities
  for update using (auth.uid() = teacher_id);

-- Teachers can delete their own activities
create policy "activities_delete_teacher" on public.activities
  for delete using (auth.uid() = teacher_id);
