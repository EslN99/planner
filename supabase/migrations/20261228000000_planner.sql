-- Planner: tabelas e RLS (Supabase, Postgres 15 ou superior).
-- Cobre as etapas 1, 2 e 3. Só adiciona, não altera tabelas existentes,
-- exceto por um índice único em life_areas, usado pelas chaves abaixo.
-- As chaves compostas (id, user_id) impedem ligar um item ao dado de outra pessoa.

begin;

-- life_areas vem do briefing original. Criada aqui só se ainda não existir.
create table if not exists public.life_areas (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  icon text,
  color_token text,
  sort_order int not null default 0,
  is_active boolean not null default true
);
create unique index if not exists life_areas_id_user_idx on public.life_areas (id, user_id);
alter table public.life_areas enable row level security;
do $$ begin
  if not exists (select 1 from pg_policies where schemaname = 'public' and tablename = 'life_areas') then
    create policy life_areas_own on public.life_areas for all to authenticated
      using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id);
  end if;
end $$;

create or replace function public.planner_touch() returns trigger
language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;

create table public.planner_module_settings (
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  module_key text not null check (module_key in ('agenda','tarefas','financas','saude','casa_mercado','estudos','listas')),
  is_enabled boolean not null default true,
  sort_order int not null default 0,
  updated_at timestamptz not null default now(),
  primary key (user_id, module_key)
);

create table public.planner_events (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  life_area_id uuid,
  title text not null check (length(title) between 1 and 200),
  start_at timestamptz not null,
  end_at timestamptz not null,
  is_all_day boolean not null default false,
  timezone text not null default 'America/Sao_Paulo',
  recurrence_rule text,
  excluded_dates date[] not null default '{}',
  reminder_minutes int check (reminder_minutes >= 0),
  notes text,
  external_provider text check (external_provider in ('google')),
  external_event_id text,
  external_etag text,
  external_synced_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  check (end_at >= start_at),
  unique (user_id, external_provider, external_event_id),
  foreign key (life_area_id, user_id) references public.life_areas (id, user_id) on delete set null (life_area_id)
);
create index planner_events_idx on public.planner_events (user_id, start_at);

create table public.tasks (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  life_area_id uuid,
  title text not null check (length(title) between 1 and 200),
  due_date date,
  priority text not null default 'medium' check (priority in ('low','medium','high')),
  recurrence_rule text,
  is_bill boolean not null default false,
  is_completed boolean not null default false,
  completed_at timestamptz,
  subtasks_json jsonb not null default '[]' check (jsonb_typeof(subtasks_json) = 'array'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (life_area_id, user_id) references public.life_areas (id, user_id) on delete set null (life_area_id)
);
create index tasks_idx on public.tasks (user_id, is_completed, due_date);

create table public.finance_categories (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  monthly_limit numeric(12,2) check (monthly_limit >= 0),
  type text not null check (type in ('income','expense')),
  color_token text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.finance_transactions (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  category_id uuid,
  title text not null,
  amount numeric(12,2) not null check (amount >= 0),
  type text not null check (type in ('income','expense')),
  due_date date not null,
  paid_at timestamptz,
  status text not null default 'pending' check (status in ('pending','paid')),
  is_recurring boolean not null default false,
  recurrence_rule text,
  reminder_days_before int check (reminder_days_before >= 0),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (category_id, user_id) references public.finance_categories (id, user_id) on delete set null (category_id)
);
create index finance_transactions_idx on public.finance_transactions (user_id, due_date);

create table public.dependents (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  relationship text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.health_appointments (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  dependent_id uuid,
  title text not null,
  specialty text,
  location text,
  appointment_at timestamptz not null,
  reminder_minutes int check (reminder_minutes >= 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (dependent_id, user_id) references public.dependents (id, user_id) on delete cascade
);
create index health_appointments_idx on public.health_appointments (user_id, appointment_at);

create table public.medications (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  dependent_id uuid,
  name text not null,
  dosage text,
  schedule_times_json jsonb not null default '[]' check (jsonb_typeof(schedule_times_json) = 'array'),
  recurrence_rule text,
  start_date date not null default current_date,
  end_date date,
  is_active boolean not null default true,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  check (end_date is null or end_date >= start_date),
  foreign key (dependent_id, user_id) references public.dependents (id, user_id) on delete cascade
);

create table public.home_rooms (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.home_tasks (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  room_id uuid not null,
  title text not null,
  frequency text not null check (frequency in ('daily','weekly','biweekly','monthly')),
  last_completed_at timestamptz,
  next_due_date date,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (room_id, user_id) references public.home_rooms (id, user_id) on delete cascade
);
create index home_tasks_idx on public.home_tasks (user_id, next_due_date);

create table public.shopping_items (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null check (length(name) between 1 and 120),
  section text not null default 'Outros',
  quantity text,
  is_checked boolean not null default false,
  created_from text not null default 'manual' check (created_from in ('manual','voice','text')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);
create index shopping_items_idx on public.shopping_items (user_id, is_checked);

create table public.study_subjects (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  name text not null,
  color_token text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.study_items (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  subject_id uuid not null,
  title text not null,
  item_type text not null check (item_type in ('session','review','exam')),
  scheduled_date date not null,
  is_completed boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (subject_id, user_id) references public.study_subjects (id, user_id) on delete cascade
);
create index study_items_idx on public.study_items (user_id, scheduled_date);

create table public.birthdays (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  person_name text not null,
  birth_date date not null,
  reminder_days_before int not null default 1 check (reminder_days_before >= 0),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.reading_items (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null,
  author text,
  status text not null default 'want' check (status in ('want','reading','done')),
  progress_percent int not null default 0 check (progress_percent between 0 and 100),
  rating int check (rating between 1 and 5),
  notes text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.custom_lists (
  id uuid not null default gen_random_uuid(),
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  title text not null,
  icon text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id)
);

create table public.custom_list_items (
  id uuid not null default gen_random_uuid(),
  list_id uuid not null,
  user_id uuid not null default auth.uid() references auth.users (id) on delete cascade,
  content text not null,
  is_checked boolean not null default false,
  sort_order int not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  primary key (id),
  unique (id, user_id),
  foreign key (list_id, user_id) references public.custom_lists (id, user_id) on delete cascade
);
create index custom_list_items_idx on public.custom_list_items (list_id, sort_order);

-- RLS: cada pessoa só acessa as próprias linhas.
do $$
declare t text;
begin
  foreach t in array array[
    'planner_module_settings',
    'planner_events',
    'tasks',
    'finance_categories',
    'finance_transactions',
    'dependents',
    'health_appointments',
    'medications',
    'home_rooms',
    'home_tasks',
    'shopping_items',
    'study_subjects',
    'study_items',
    'birthdays',
    'reading_items',
    'custom_lists',
    'custom_list_items'
  ] loop
    execute format('alter table public.%I enable row level security', t);
    execute format('create policy %I on public.%I for all to authenticated using ((select auth.uid()) = user_id) with check ((select auth.uid()) = user_id)', t || '_own', t);
    execute format('revoke all on public.%I from anon', t);
    execute format('grant select, insert, update, delete on public.%I to authenticated', t);
    execute format('create trigger %I before update on public.%I for each row execute function public.planner_touch()', t || '_touch', t);
  end loop;
end $$;

commit;
