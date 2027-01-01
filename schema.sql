create table if not exists registrations (
  id serial primary key,
  email text not null,
  answers jsonb not null,
  token uuid not null default gen_random_uuid(),
  verified boolean not null default false,
  created_at timestamptz not null default now()
);

alter table registrations add column if not exists password_hash text;
alter table registrations add column if not exists fails int not null default 0;
alter table registrations add column if not exists locked_until timestamptz;

-- v7: sessions, indexes and one password account per email (safe to run again)
create table if not exists sessions (
  token_hash text primary key,
  email text not null,
  expires_at timestamptz not null
);
create index if not exists sessions_email on sessions (email);
create index if not exists registrations_email on registrations (email, created_at);
create unique index if not exists registrations_token on registrations (token);
update registrations r set password_hash = null where password_hash is not null and exists
  (select 1 from registrations n where n.email = r.email and n.password_hash is not null and n.id > r.id);
create unique index if not exists one_account_per_email on registrations (email) where password_hash is not null;
