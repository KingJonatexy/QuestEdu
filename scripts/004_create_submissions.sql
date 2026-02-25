-- Student submissions for activities
create table if not exists public.submissions (
  id uuid primary key default gen_random_uuid(),
  activity_id uuid not null references public.activities(id) on delete cascade,
  student_id uuid not null references public.profiles(id) on delete cascade,
  content text not null default '',
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  submitted_at timestamptz not null default now(),
  reviewed_at timestamptz,
  unique(activity_id, student_id)
);

alter table public.submissions enable row level security;

-- Students can read their own submissions
create policy "submissions_select_student" on public.submissions
  for select using (auth.uid() = student_id);

-- Students can insert their own submissions
create policy "submissions_insert_student" on public.submissions
  for insert with check (auth.uid() = student_id);

-- Teachers can read submissions for their activities
create policy "submissions_select_teacher" on public.submissions
  for select using (
    exists (
      select 1 from public.activities a
      where a.id = activity_id and a.teacher_id = auth.uid()
    )
  );

-- Teachers can update submissions for their activities (approve/reject)
create policy "submissions_update_teacher" on public.submissions
  for update using (
    exists (
      select 1 from public.activities a
      where a.id = activity_id and a.teacher_id = auth.uid()
    )
  );
