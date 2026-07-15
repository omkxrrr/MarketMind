create extension if not exists pgcrypto;

create table if not exists users (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text unique not null,
  password_hash text not null,
  created_at timestamptz default now()
);

create table if not exists stocks (
  symbol text primary key,
  company_name text not null,
  exchange text not null default 'NSE',
  sector text
);

insert into stocks (symbol, company_name, exchange, sector) values
  ('TCS', 'Tata Consultancy Services', 'NSE', 'IT Services'),
  ('RELIANCE', 'Reliance Industries', 'NSE', 'Energy and Retail'),
  ('INFY', 'Infosys', 'NSE', 'IT Services'),
  ('HDFCBANK', 'HDFC Bank', 'NSE', 'Banking'),
  ('TATAMOTORS', 'Tata Motors', 'NSE', 'Automobile'),
  ('SBIN', 'State Bank of India', 'NSE', 'Banking')
on conflict (symbol) do update set
  company_name = excluded.company_name,
  exchange = excluded.exchange,
  sector = excluded.sector;

create table if not exists stock_prices (
  symbol text references stocks(symbol) on delete cascade,
  date date not null,
  open numeric not null,
  high numeric not null,
  low numeric not null,
  close numeric not null,
  volume numeric not null default 0,
  created_at timestamptz default now(),
  primary key (symbol, date)
);

create table if not exists watchlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  symbol text references stocks(symbol) on delete cascade,
  added_at timestamptz default now(),
  unique(user_id, symbol)
);

create table if not exists predictions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete set null,
  symbol text references stocks(symbol),
  current_price numeric not null,
  predicted_price numeric not null,
  predicted_range text not null,
  predicted_trend text not null,
  confidence integer not null,
  signal text not null,
  risk text not null,
  model_version text not null,
  prediction_date date not null default current_date,
  target_date date not null,
  actual_trend text,
  actual_price numeric,
  is_correct boolean,
  created_at timestamptz default now()
);

create table if not exists alerts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid references users(id) on delete cascade,
  symbol text references stocks(symbol),
  condition text not null,
  target_price numeric,
  is_active boolean default true
);
