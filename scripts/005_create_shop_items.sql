-- Shop items catalog for avatar customization
create table if not exists public.shop_items (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  description text not null default '',
  category text not null check (category in ('hat', 'shirt', 'accessory', 'face', 'background')),
  price integer not null default 10,
  svg_data jsonb not null default '{}',
  rarity text not null default 'common' check (rarity in ('common', 'rare', 'epic', 'legendary')),
  created_at timestamptz not null default now()
);

alter table public.shop_items enable row level security;

-- All authenticated users can read shop items
create policy "shop_items_select_all" on public.shop_items
  for select using (auth.uid() is not null);
