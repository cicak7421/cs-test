-- =========================================================
-- PT Tre Joy Ease Indonesia — Recruitment Platform (CS Test) — Supabase Schema
-- Semua tabel memakai prefix cs_ supaya aman berbagi satu project Supabase
-- dengan aplikasi lain (mis. BagusBag). Script ini HANYA membuat tabel cs_*
-- dan aman dijalankan berulang (if not exists).
-- Jalankan di Supabase SQL Editor sebelum deploy.
-- =========================================================

create extension if not exists "pgcrypto";

-- Kandidat / peserta test
create table if not exists cs_candidates (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  phone text,
  applied_position text,
  platform_focus text default 'both'
    check (platform_focus in ('shopee', 'tiktok', 'both')),

  status text not null default 'in_progress'
    check (status in ('in_progress', 'knowledge_done', 'completed', 'expired')),

  knowledge_time_limit_minutes int not null default 15,
  complaint_time_limit_minutes int not null default 15,

  started_at timestamptz not null default now(),
  knowledge_submitted_at timestamptz,
  completed_at timestamptz,

  knowledge_score int,
  knowledge_total int,
  auto_submitted_knowledge boolean default false,
  auto_submitted_complaint boolean default false,

  essay_score int,
  complaint_score int,
  total_score int,
  ai_evaluation jsonb,
  evaluated_at timestamptz,
  decision text not null default 'new'
    check (decision in ('new', 'shortlist', 'interview', 'hired', 'rejected')),
  hr_notes text,
  tab_switches int not null default 0,
  paste_count int not null default 0,

  created_at timestamptz not null default now()
);

-- Jawaban test pengetahuan (multiple choice + focus match + essay)
create table if not exists cs_test_answers (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references cs_candidates(id) on delete cascade,
  question_id text not null,
  question_type text not null
    check (question_type in ('multiple_choice', 'focus_match', 'essay')),
  question_text text,
  answer text,
  correct_answer text,
  is_correct boolean,
  created_at timestamptz not null default now()
);

-- Sesi simulasi komplain AI (satu kandidat = satu sesi)
create table if not exists cs_complaint_simulations (
  id uuid primary key default gen_random_uuid(),
  candidate_id uuid not null references cs_candidates(id) on delete cascade,
  platform text check (platform in ('shopee', 'tiktok')),
  scenario_topic text,
  persona text,
  created_at timestamptz not null default now()
);

-- Transkrip percakapan simulasi (AI customer <-> kandidat sebagai CS)
create table if not exists cs_complaint_messages (
  id uuid primary key default gen_random_uuid(),
  simulation_id uuid not null references cs_complaint_simulations(id) on delete cascade,
  role text not null check (role in ('ai_customer', 'agent')),
  message text not null,
  created_at timestamptz not null default now()
);

create index if not exists cs_idx_test_answers_candidate on cs_test_answers(candidate_id);
create index if not exists cs_idx_complaint_sim_candidate on cs_complaint_simulations(candidate_id);
create index if not exists cs_idx_complaint_msg_sim on cs_complaint_messages(simulation_id);
create index if not exists cs_idx_candidates_status on cs_candidates(status);
create index if not exists cs_idx_candidates_created on cs_candidates(created_at desc);
create index if not exists cs_idx_candidates_total on cs_candidates(total_score desc);
create unique index if not exists cs_uniq_candidates_email on cs_candidates(lower(email));

-- Semua akses lewat Service Role Key di serverless functions (api/*.js).
-- RLS aktif tanpa policy -> akses via anon key ditolak.
alter table cs_candidates enable row level security;
alter table cs_test_answers enable row level security;
alter table cs_complaint_simulations enable row level security;
alter table cs_complaint_messages enable row level security;

-- Tes kecepatan mengetik (tahap terakhir). Aman dijalankan berulang.
alter table cs_candidates add column if not exists typing_wpm int;
alter table cs_candidates add column if not exists typing_accuracy int;
alter table cs_candidates add column if not exists typing_chars int;
alter table cs_candidates add column if not exists typing_errors int;
alter table cs_candidates add column if not exists typing_seconds int;
alter table cs_candidates add column if not exists typing_paste_count int not null default 0;
alter table cs_candidates add column if not exists typing_submitted_at timestamptz;

-- Teks pilihan & jawaban per soal (untuk tampilan panel HR). Aman dijalankan berulang.
alter table cs_test_answers add column if not exists answer_text text;
alter table cs_test_answers add column if not exists options jsonb;

-- =========================================================
-- Role terbatas cs_app
-- Database ini dipakai bareng BagusBag. Server cs-test TIDAK memakai
-- service_role key; ia login sebagai role cs_app (lewat JWT bertanda
-- tangan JWT secret project) yang hanya bisa mengakses tabel cs_*.
-- =========================================================
do $$ begin
  if not exists (select 1 from pg_roles where rolname = 'cs_app') then create role cs_app nologin noinherit; end if;
end $$;
grant cs_app to authenticator;
grant usage on schema public to cs_app;
grant select, insert, update, delete on public.cs_candidates, public.cs_test_answers, public.cs_complaint_simulations, public.cs_complaint_messages to cs_app;
drop policy if exists cs_app_all on public.cs_candidates;
create policy cs_app_all on public.cs_candidates for all to cs_app using (true) with check (true);
drop policy if exists cs_app_all on public.cs_test_answers;
create policy cs_app_all on public.cs_test_answers for all to cs_app using (true) with check (true);
drop policy if exists cs_app_all on public.cs_complaint_simulations;
create policy cs_app_all on public.cs_complaint_simulations for all to cs_app using (true) with check (true);
drop policy if exists cs_app_all on public.cs_complaint_messages;
create policy cs_app_all on public.cs_complaint_messages for all to cs_app using (true) with check (true);

-- =========================================================
-- Training & tes host live BagusBag Jakarta (halaman /live).
-- Satu baris = satu percobaan tes. Aman dijalankan berulang.
-- =========================================================
create table if not exists cs_live_attempts (
  id uuid primary key default gen_random_uuid(),
  host_name text not null,
  phone text,
  status text not null default 'in_progress' check (status in ('in_progress', 'submitted')),
  training_seconds int not null default 0,
  started_at timestamptz not null default now(),
  submitted_at timestamptz,
  duration_seconds int,
  score int,
  total int,
  percent int,
  passed boolean,
  module_scores jsonb,
  answers jsonb,
  tab_switches int not null default 0,
  auto_submitted boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists cs_idx_live_attempts_started on cs_live_attempts(started_at desc);
create index if not exists cs_idx_live_attempts_phone on cs_live_attempts(phone);
alter table cs_live_attempts enable row level security;
grant select, insert, update, delete on public.cs_live_attempts to cs_app;
drop policy if exists cs_app_all on public.cs_live_attempts;
create policy cs_app_all on public.cs_live_attempts for all to cs_app using (true) with check (true);

-- Kolom cadangan, saat ini tidak dipakai (dulu: daftar modul yang dilewati). Aman dijalankan berulang.
alter table cs_live_attempts add column if not exists skipped_modules jsonb;
