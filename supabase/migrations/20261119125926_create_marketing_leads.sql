create table public.marketing_leads (
  id uuid primary key default gen_random_uuid(),
  type text not null check (type in ('waitlist', 'audit_request', 'contact')),
  name text,
  email text not null,
  business_name text not null,
  maps_url text,
  website text,
  niche text,
  locations integer check (locations is null or locations > 0),
  message text,
  utm_source text,
  utm_medium text,
  utm_campaign text,
  utm_term text,
  utm_content text,
  landing_path text,
  referrer text,
  created_at timestamptz not null default now()
);

create index marketing_leads_type_created_at_idx on public.marketing_leads (type, created_at desc);
create index marketing_leads_email_idx on public.marketing_leads (email);

create table public.marketing_rate_limits (
  ip_hash text primary key,
  window_started_at timestamptz not null default now(),
  attempts integer not null default 0 check (attempts >= 0),
  updated_at timestamptz not null default now()
);

alter table public.marketing_leads enable row level security;
alter table public.marketing_rate_limits enable row level security;

revoke all on table public.marketing_leads from anon, authenticated;
revoke all on table public.marketing_rate_limits from anon, authenticated;
grant all on table public.marketing_leads to service_role;
grant all on table public.marketing_rate_limits to service_role;

create or replace function public.check_marketing_rate_limit(p_ip_hash text)
returns boolean
language plpgsql
security invoker
set search_path = ''
as $$
declare
  is_allowed boolean;
begin
  insert into public.marketing_rate_limits (ip_hash, window_started_at, attempts, updated_at)
  values (p_ip_hash, now(), 1, now())
  on conflict (ip_hash) do update set
    window_started_at = case
      when public.marketing_rate_limits.window_started_at <= now() - interval '1 hour' then now()
      else public.marketing_rate_limits.window_started_at
    end,
    attempts = case
      when public.marketing_rate_limits.window_started_at <= now() - interval '1 hour' then 1
      else public.marketing_rate_limits.attempts + 1
    end,
    updated_at = now()
  returning attempts <= 5 into is_allowed;

  return is_allowed;
end;
$$;

revoke all on function public.check_marketing_rate_limit(text) from public, anon, authenticated;
grant execute on function public.check_marketing_rate_limit(text) to service_role;
