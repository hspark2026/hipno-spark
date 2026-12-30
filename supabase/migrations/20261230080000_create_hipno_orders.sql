-- HIPNO-SPARK: production migration for private retail-order requests.
-- This migration is idempotent so it is safe if schema.sql was already applied.
create table if not exists public.hipno_orders (
  id text primary key,
  created_at timestamptz not null default now(),
  customer jsonb not null check (jsonb_typeof(customer) = 'object'),
  lines jsonb not null check (jsonb_typeof(lines) = 'array'),
  count integer not null check (count between 1 and 999),
  subtotal_paise integer not null check (subtotal_paise >= 0),
  discount_paise integer not null check (discount_paise >= 0),
  total_paise integer not null check (total_paise = subtotal_paise - discount_paise and total_paise >= 0),
  shipping_paise integer check (shipping_paise >= 0),
  fulfillment_status text not null default 'new' check (fulfillment_status in ('new','confirmed','packed','shipped','delivered','cancelled')),
  payment_status text not null default 'pending' check (payment_status in ('pending','paid','refunded')),
  payment_reference text,
  admin_note text
);
create index if not exists hipno_orders_created_at_idx on public.hipno_orders (created_at desc);
alter table public.hipno_orders enable row level security;
revoke all on table public.hipno_orders from anon, authenticated;
grant select, insert, update, delete on public.hipno_orders to service_role;
