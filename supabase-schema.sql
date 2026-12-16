-- Ascend AP: database setup for student accounts and saved progress.
-- Run this once in your Supabase project: SQL Editor > New query > Run.

create table if not exists public.student_state (
  user_id uuid primary key references auth.users (id) on delete cascade,
  state jsonb not null default '{}'::jsonb,
  updated_at timestamptz not null default now()
);

alter table public.student_state enable row level security;

-- Each student can read only their own saved progress.
drop policy if exists "Students read own state" on public.student_state;
create policy "Students read own state"
  on public.student_state
  for select
  to authenticated
  using ((select auth.uid()) = user_id);

-- Each student can create only their own row.
drop policy if exists "Students insert own state" on public.student_state;
create policy "Students insert own state"
  on public.student_state
  for insert
  to authenticated
  with check ((select auth.uid()) = user_id);

-- Each student can update only their own row.
drop policy if exists "Students update own state" on public.student_state;
create policy "Students update own state"
  on public.student_state
  for update
  to authenticated
  using ((select auth.uid()) = user_id)
  with check ((select auth.uid()) = user_id);

grant select, insert, update on public.student_state to authenticated;
revoke all on public.student_state from anon;
