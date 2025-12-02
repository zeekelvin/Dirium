create extension if not exists "pgcrypto";

create type listing_type as enum ('EQUIPMENT', 'PART');
create type price_type as enum ('FIXED', 'DAY', 'WEEK');
create type load_status as enum ('DRAFT', 'OPEN', 'AWARDED', 'IN_TRANSIT', 'DELIVERED', 'CANCELLED');
create type bid_status as enum ('PENDING', 'ACCEPTED', 'REJECTED', 'WITHDRAWN');
create type payment_entity as enum ('ORDER', 'RENTAL', 'LOAD');
create type dispute_status as enum ('OPEN', 'UNDER_REVIEW', 'RESOLVED', 'REJECTED');
create type tracking_type as enum ('PICKED_UP', 'IN_TRANSIT', 'CHECKPOINT', 'DELIVERED');

create table users (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  phone text,
  role text check (role in ('BUYER', 'SELLER', 'CARRIER', 'ADMIN')) not null,
  name text,
  country text,
  rating numeric default 0,
  created_at timestamptz default now()
);

create table kyc_verifications (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  provider text not null,
  status text check (status in ('PENDING', 'APPROVED', 'REJECTED')) default 'PENDING',
  documents jsonb,
  reviewed_by uuid,
  reviewed_at timestamptz,
  created_at timestamptz default now()
);

create table listings (
  id uuid primary key default gen_random_uuid(),
  seller_id uuid references users(id) on delete cascade,
  type listing_type not null,
  title text not null,
  description text,
  category text,
  make text,
  model text,
  year int,
  condition text,
  price_type price_type,
  price numeric,
  currency text default 'NGN',
  location jsonb,
  availability jsonb,
  status text default 'ACTIVE',
  created_at timestamptz default now()
);

create table listing_images (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references listings(id) on delete cascade,
  url text not null,
  sort int default 0,
  created_at timestamptz default now()
);

create table inventory_items (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references listings(id) on delete cascade,
  sku text,
  quantity int default 0,
  created_at timestamptz default now()
);

create table orders (
  id uuid primary key default gen_random_uuid(),
  buyer_id uuid references users(id) on delete set null,
  total_amount numeric not null,
  currency text default 'NGN',
  status text default 'PENDING',
  escrow_status text default 'UNFUNDED',
  payment_intent_id text,
  created_at timestamptz default now()
);

create table order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid references orders(id) on delete cascade,
  listing_id uuid references listings(id) on delete set null,
  quantity int not null default 1,
  unit_price numeric not null,
  created_at timestamptz default now()
);

create table rentals (
  id uuid primary key default gen_random_uuid(),
  renter_id uuid references users(id) on delete set null,
  listing_id uuid references listings(id) on delete set null,
  start_date date not null,
  end_date date not null,
  daily_rate numeric not null,
  deposit_amount numeric default 0,
  status text default 'REQUESTED',
  escrow_id text,
  created_at timestamptz default now()
);

create table loads (
  id uuid primary key default gen_random_uuid(),
  shipper_id uuid references users(id) on delete set null,
  origin jsonb not null,
  destination jsonb not null,
  commodity text,
  weight_kg numeric,
  volume_cbm numeric,
  dims jsonb,
  ready_date date,
  due_date date,
  bin_price numeric,
  status load_status default 'DRAFT',
  created_at timestamptz default now()
);

create table bids (
  id uuid primary key default gen_random_uuid(),
  load_id uuid references loads(id) on delete cascade,
  carrier_id uuid references users(id) on delete set null,
  amount numeric not null,
  currency text default 'NGN',
  eta_days int,
  message text,
  status bid_status default 'PENDING',
  created_at timestamptz default now()
);

create table tracking_events (
  id uuid primary key default gen_random_uuid(),
  load_id uuid references loads(id) on delete cascade,
  type tracking_type not null,
  occurred_at timestamptz default now(),
  lat numeric,
  lng numeric,
  note text
);

create table payments (
  id uuid primary key default gen_random_uuid(),
  entity_type payment_entity not null,
  entity_id uuid not null,
  amount numeric not null,
  currency text default 'NGN',
  provider text,
  status text,
  raw jsonb,
  created_at timestamptz default now()
);

create table disputes (
  id uuid primary key default gen_random_uuid(),
  entity_type payment_entity not null,
  entity_id uuid not null,
  opened_by uuid references users(id) on delete set null,
  reason_code text,
  description text,
  status dispute_status default 'OPEN',
  created_at timestamptz default now()
);

create table messages (
  id uuid primary key default gen_random_uuid(),
  from_user uuid references users(id) on delete set null,
  to_user uuid references users(id) on delete set null,
  entity_ref jsonb,
  body text not null,
  created_at timestamptz default now()
);

create index idx_listings_type_status_created on listings (type, status, created_at desc);
create index idx_listings_search on listings using gin (to_tsvector('simple', coalesce(title, '') || ' ' || coalesce(description, '')));
create index idx_listings_location on listings using gin (location);
create index idx_loads_status_created on loads (status, created_at desc);
create index idx_bids_load on bids (load_id);
create index idx_tracking_load on tracking_events (load_id, occurred_at desc);
create index idx_payments_entity on payments (entity_type, entity_id);
create index idx_disputes_entity on disputes (entity_type, entity_id);
create index idx_messages_thread on messages (from_user, to_user, created_at desc);

comment on table payments is 'Escrow + settlement records across orders/rentals/loads';
comment on table disputes is 'Evidence-driven dispute objects; expand with attachments later';

-- RLS is off by default in Supabase; enable and add policies per role when routes are ready.
