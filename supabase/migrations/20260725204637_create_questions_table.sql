-- Read-only content table for the "Verdadeiro ou Falso" quiz.
-- No auth/accounts in this app: RLS only needs to allow public SELECT
-- and block all writes from the client (writes happen via the dashboard
-- or service-role key, never from the anon key used by the app).

create type public.question_level as enum ('iniciante', 'intermediario', 'avancado');

create table public.questions (
  id uuid primary key default gen_random_uuid(),
  statement text not null,
  is_true boolean not null,
  level public.question_level not null,
  category text not null,
  explanation text not null,
  order_index int not null,
  created_at timestamptz not null default now(),
  unique (level, order_index)
);

alter table public.questions enable row level security;

create policy "Anyone can read questions"
  on public.questions
  for select
  to anon, authenticated
  using (true);
