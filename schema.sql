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
