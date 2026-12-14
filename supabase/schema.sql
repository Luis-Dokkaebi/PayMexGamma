-- ============================================================================
-- Pay Mex Capital — esquema Supabase (PostgreSQL)
-- Ejecuta este script en Supabase > SQL Editor.
-- Acceso: las API routes usan la service role key (solo servidor).
-- RLS está activo y SIN políticas para anon/authenticated: el navegador no
-- puede leer ni escribir directamente en estas tablas.
-- ============================================================================

create extension if not exists "pgcrypto";

-- ----------------------------------------------------------------------------
-- 1. cohort_metrics: evolución real de la cohorte fundadora
-- ----------------------------------------------------------------------------
create table if not exists public.cohort_metrics (
  id                      uuid primary key default gen_random_uuid(),
  cohort_name             text        not null default 'Cohorte Fundadora',
  period_month            date        not null,              -- primer día del mes medido
  active_users            integer     not null check (active_users >= 0),
  new_users               integer     check (new_users >= 0),
  churned_users           integer     check (churned_users >= 0),
  china_orders            integer     check (china_orders >= 0),            -- pedidos colocados en China
  gmv_usd                 numeric(14,2) check (gmv_usd >= 0),               -- valor de mercancía importada
  net_revenue_usd         numeric(14,2) check (net_revenue_usd >= 0),       -- margen comercial + logística
  monthly_retention_pct   numeric(5,2) check (monthly_retention_pct between 0 and 100),
  repurchase_rate_pct     numeric(5,2) check (repurchase_rate_pct between 0 and 100),
  sean_ellis_respondents  integer     check (sean_ellis_respondents >= 0),
  sean_ellis_very_disappointed_pct numeric(5,2)
                          check (sean_ellis_very_disappointed_pct between 0 and 100),
  notes                   text,
  created_at              timestamptz not null default now(),
  unique (cohort_name, period_month)
);

create index if not exists cohort_metrics_period_idx
  on public.cohort_metrics (period_month desc);

-- ----------------------------------------------------------------------------
-- 2. investor_memorandums: diagnósticos VC 2027 editables y versionados
-- ----------------------------------------------------------------------------
create table if not exists public.investor_memorandums (
  id          uuid primary key default gen_random_uuid(),
  slug        text        not null default 'pay-mex-pre-seed',
  version     integer     not null check (version > 0),
  title       text        not null check (char_length(title) between 3 and 200),
  content     text        not null check (char_length(content) between 20 and 50000),
  author      text        check (char_length(author) <= 120),
  created_at  timestamptz not null default now(),
  unique (slug, version)
);

create index if not exists investor_memorandums_slug_version_idx
  on public.investor_memorandums (slug, version desc);

-- Asigna la siguiente versión de forma atómica por slug.
create or replace function public.next_memorandum_version()
returns trigger
language plpgsql
as $$
begin
  perform pg_advisory_xact_lock(hashtext(new.slug));
  select coalesce(max(version), 0) + 1
    into new.version
    from public.investor_memorandums
   where slug = new.slug;
  return new;
end;
$$;

drop trigger if exists investor_memorandums_version on public.investor_memorandums;
create trigger investor_memorandums_version
  before insert on public.investor_memorandums
  for each row execute function public.next_memorandum_version();

-- ----------------------------------------------------------------------------
-- 3. investor_leads: solicitudes de reunión / Data Room
-- ----------------------------------------------------------------------------
create table if not exists public.investor_leads (
  id              uuid primary key default gen_random_uuid(),
  name            text        not null check (char_length(name) between 2 and 120),
  firm            text        check (char_length(firm) <= 160),
  email           text        not null check (char_length(email) <= 254 and email ~* '^[^@\s]+@[^@\s]+\.[^@\s]{2,}$'),
  stage_interest  text        not null check (stage_interest in ('angel','pre-seed','seed','series-a','other')),
  notes           text        check (char_length(notes) <= 2000),
  created_at      timestamptz not null default now()
);

create index if not exists investor_leads_created_idx
  on public.investor_leads (created_at desc);

-- ----------------------------------------------------------------------------
-- Row Level Security: denegar todo a clientes anónimos/autenticados.
-- La service role key omite RLS y solo vive en el servidor.
-- ----------------------------------------------------------------------------
alter table public.cohort_metrics       enable row level security;
alter table public.investor_memorandums enable row level security;
alter table public.investor_leads       enable row level security;

revoke all on public.cohort_metrics, public.investor_memorandums, public.investor_leads
  from anon, authenticated;

-- ----------------------------------------------------------------------------
-- Datos semilla: SOLO lo verificado hoy. Los campos aún no medidos quedan NULL
-- (no se inventan métricas). Actualízalos con datos reales de operación.
-- ----------------------------------------------------------------------------
insert into public.cohort_metrics (cohort_name, period_month, active_users, notes)
values ('Cohorte Fundadora', date '2026-12-01', 13,
        'Línea base: 13 usuarios activos comprando en China vía app Pay Mex. Retención, pedidos y Sean Ellis pendientes de carga.')
on conflict (cohort_name, period_month) do nothing;
