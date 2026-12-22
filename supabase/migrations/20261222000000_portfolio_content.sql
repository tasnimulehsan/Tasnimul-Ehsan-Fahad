create extension if not exists pgcrypto;

create table if not exists public.portfolio_admins (
  user_id uuid primary key references auth.users (id) on delete cascade,
  created_at timestamptz not null default now()
);

alter table public.portfolio_admins enable row level security;

drop policy if exists "portfolio admins can view their own access" on public.portfolio_admins;
create policy "portfolio admins can view their own access"
  on public.portfolio_admins
  for select
  to authenticated
  using (user_id = (select auth.uid()));

create or replace function public.is_portfolio_admin()
returns boolean
language sql
stable
security definer
set search_path = ''
as $$
  select exists (
    select 1
    from public.portfolio_admins
    where user_id = (select auth.uid())
  );
$$;

revoke all on function public.is_portfolio_admin() from public;
grant execute on function public.is_portfolio_admin() to anon, authenticated;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  summary text not null default '',
  category text not null default 'Creative marketing',
  year integer,
  external_url text,
  cover_image_url text,
  featured boolean not null default false,
  sort_order integer not null default 0,
  status text not null default 'draft' check (status in ('draft', 'published')),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.articles (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  excerpt text not null default '',
  body_markdown text not null default '',
  tags text[] not null default '{}',
  cover_image_url text,
  status text not null default 'draft' check (status in ('draft', 'published')),
  published_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create or replace function public.set_updated_at()
returns trigger
language plpgsql
set search_path = ''
as $$
begin
  new.updated_at = now();
  return new;
end;
$$;

drop trigger if exists projects_set_updated_at on public.projects;
create trigger projects_set_updated_at
  before update on public.projects
  for each row execute function public.set_updated_at();

drop trigger if exists articles_set_updated_at on public.articles;
create trigger articles_set_updated_at
  before update on public.articles
  for each row execute function public.set_updated_at();

alter table public.projects enable row level security;
alter table public.articles enable row level security;

drop policy if exists "published projects are public" on public.projects;
create policy "published projects are public"
  on public.projects for select to anon, authenticated
  using (status = 'published' or (select public.is_portfolio_admin()));

drop policy if exists "admins manage projects" on public.projects;
create policy "admins manage projects"
  on public.projects for all to authenticated
  using ((select public.is_portfolio_admin()))
  with check ((select public.is_portfolio_admin()));

drop policy if exists "published articles are public" on public.articles;
create policy "published articles are public"
  on public.articles for select to anon, authenticated
  using (status = 'published' or (select public.is_portfolio_admin()));

drop policy if exists "admins manage articles" on public.articles;
create policy "admins manage articles"
  on public.articles for all to authenticated
  using ((select public.is_portfolio_admin()))
  with check ((select public.is_portfolio_admin()));

grant select on public.projects, public.articles to anon, authenticated;
grant insert, update, delete on public.projects, public.articles to authenticated;
grant select on public.portfolio_admins to authenticated;
