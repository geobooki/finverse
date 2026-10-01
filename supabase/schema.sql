create extension if not exists "uuid-ossp";

create table if not exists profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null default '',
  base_currency text not null default 'KRW',
  timezone text not null default 'Asia/Seoul',
  created_at timestamptz not null default now()
);

create table if not exists accounts (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  institution text not null,
  name text not null,
  account_type text not null check (account_type in ('checking','savings','card','brokerage','cash')),
  currency text not null default 'KRW',
  is_included boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists transactions (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  account_id uuid not null references accounts(id) on delete cascade,
  occurred_at timestamptz not null,
  amount numeric(18,2) not null,
  merchant text,
  category text,
  direction text not null check (direction in ('income','expense','transfer')),
  transfer_group_id uuid,
  source text not null default 'manual',
  created_at timestamptz not null default now()
);

create index if not exists transactions_profile_date_idx on transactions(profile_id, occurred_at desc);
create index if not exists transactions_transfer_idx on transactions(transfer_group_id);

create table if not exists holdings (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  account_id uuid not null references accounts(id) on delete cascade,
  ticker text not null,
  name text not null,
  market text not null check (market in ('KR','US','OTHER')),
  asset_class text not null check (asset_class in ('stock','etf','fund','bond','crypto','cash')),
  quantity numeric(20,8) not null default 0,
  average_cost numeric(18,4) not null default 0,
  currency text not null default 'KRW',
  created_at timestamptz not null default now()
);

create table if not exists trades (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  holding_id uuid not null references holdings(id) on delete cascade,
  trade_type text not null check (trade_type in ('buy','sell')),
  traded_at timestamptz not null,
  quantity numeric(20,8) not null,
  price numeric(18,4) not null,
  fee numeric(18,4) not null default 0,
  currency text not null default 'KRW',
  source text not null default 'manual'
);

create table if not exists income_events (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  holding_id uuid references holdings(id) on delete cascade,
  event_type text not null check (event_type in ('dividend','interest','distribution')),
  ex_date date,
  pay_date date,
  amount numeric(18,4) not null,
  currency text not null default 'KRW',
  status text not null default 'estimated' check (status in ('estimated','received','cancelled'))
);

create table if not exists price_snapshots (
  ticker text not null,
  market text not null,
  captured_at timestamptz not null default now(),
  price numeric(18,4) not null,
  currency text not null default 'KRW',
  provider text not null,
  primary key (ticker, market, captured_at)
);

create table if not exists investor_profiles (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  effective_from date not null default current_date,
  horizon text not null check (horizon in ('short','mid','long')),
  risk_score integer not null check (risk_score between 0 and 100),
  domestic_ratio integer not null check (domestic_ratio between 0 and 100),
  overseas_ratio integer not null check (overseas_ratio between 0 and 100),
  income_preference integer not null default 50 check (income_preference between 0 and 100),
  label text not null,
  answers jsonb not null default '{}'::jsonb
);

create table if not exists alerts (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid not null references profiles(id) on delete cascade,
  holding_id uuid references holdings(id) on delete cascade,
  rule_type text not null check (rule_type in ('target_price','target_return','holding_period','rebalance','dividend')),
  condition_json jsonb not null default '{}'::jsonb,
  channel text not null default 'in_app' check (channel in ('in_app','email','push')),
  status text not null default 'active' check (status in ('active','paused','triggered')),
  created_at timestamptz not null default now()
);

create table if not exists insights (
  id uuid primary key default uuid_generate_v4(),
  profile_id uuid references profiles(id) on delete cascade,
  as_of timestamptz not null default now(),
  topic text not null,
  title text not null,
  body text not null,
  source_url text,
  risk_level text not null default 'neutral' check (risk_level in ('low','neutral','high')),
  created_at timestamptz not null default now()
);

create index if not exists holdings_profile_idx on holdings(profile_id);
create index if not exists trades_profile_date_idx on trades(profile_id, traded_at desc);
create index if not exists income_profile_pay_date_idx on income_events(profile_id, pay_date);
create index if not exists insights_profile_date_idx on insights(profile_id, as_of desc);

alter table profiles enable row level security;
alter table accounts enable row level security;
alter table transactions enable row level security;
alter table holdings enable row level security;
alter table trades enable row level security;
alter table income_events enable row level security;
alter table investor_profiles enable row level security;
alter table alerts enable row level security;
alter table insights enable row level security;
create policy "own profile" on profiles for all using (auth.uid() = id) with check (auth.uid() = id);
create policy "own accounts" on accounts for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own transactions" on transactions for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own holdings" on holdings for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own trades" on trades for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own income events" on income_events for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own investor profiles" on investor_profiles for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own alerts" on alerts for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
create policy "own insights" on insights for all using (auth.uid() = profile_id) with check (auth.uid() = profile_id);
