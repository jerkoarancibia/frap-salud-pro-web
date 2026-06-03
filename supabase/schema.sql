-- Supabase schema for Frap Salud Pro SpA lead capture.
-- Future admin status values: nuevo, contactado, cotizado, cerrado, descartado.

create extension if not exists pgcrypto;

create table if not exists leads (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  name text not null,
  phone text not null,
  commune text,
  email text,
  product_need text not null,
  message text,
  source text default 'web',
  status text default 'nuevo',
  whatsapp_message text,
  user_agent text,
  page_url text
);

alter table leads
add column if not exists quantity integer default 1,
add column if not exists sale_unit text,
add column if not exists package_description text,
add column if not exists reference_total integer,
add column if not exists item_name text,
add column if not exists item_type text;

create table if not exists product_inquiries (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  product_id text,
  product_name text not null,
  product_category text,
  reference_price integer,
  name text,
  phone text,
  commune text,
  message text,
  source text default 'catalogo',
  status text default 'nuevo',
  whatsapp_message text,
  user_agent text,
  page_url text
);

alter table product_inquiries
add column if not exists quantity integer default 1,
add column if not exists sale_unit text,
add column if not exists package_description text,
add column if not exists reference_total integer;

create table if not exists missing_product_requests (
  id uuid primary key default gen_random_uuid(),
  created_at timestamp with time zone default now(),
  name text,
  phone text,
  commune text,
  requested_product text not null,
  message text,
  source text default 'producto_no_encontrado',
  status text default 'nuevo',
  discount_offered boolean default true,
  whatsapp_message text,
  user_agent text,
  page_url text
);

alter table missing_product_requests
add column if not exists quantity integer default 1,
add column if not exists sale_unit text,
add column if not exists package_description text,
add column if not exists reference_total integer;

alter table leads enable row level security;
alter table product_inquiries enable row level security;
alter table missing_product_requests enable row level security;

drop policy if exists "Allow public insert leads" on leads;
create policy "Allow public insert leads"
on leads
for insert
to anon
with check (true);

drop policy if exists "Allow public insert product inquiries" on product_inquiries;
create policy "Allow public insert product inquiries"
on product_inquiries
for insert
to anon
with check (true);

drop policy if exists "Allow public insert missing product requests" on missing_product_requests;
create policy "Allow public insert missing product requests"
on missing_product_requests
for insert
to anon
with check (true);
