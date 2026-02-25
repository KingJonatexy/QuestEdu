-- Student inventory for owned items
create table if not exists public.inventory (
  id uuid primary key default gen_random_uuid(),
  student_id uuid not null references public.profiles(id) on delete cascade,
  item_id uuid not null references public.shop_items(id) on delete cascade,
  equipped boolean not null default false,
  purchased_at timestamptz not null default now(),
  unique(student_id, item_id)
);

alter table public.inventory enable row level security;

-- Students can read their own inventory
create policy "inventory_select_own" on public.inventory
  for select using (auth.uid() = student_id);

-- Students can insert into their own inventory
create policy "inventory_insert_own" on public.inventory
  for insert with check (auth.uid() = student_id);

-- Students can update their own inventory (equip/unequip)
create policy "inventory_update_own" on public.inventory
  for update using (auth.uid() = student_id);
