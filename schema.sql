create table if not exists registrations (
  id serial primary key,
  email text not null,
  answers jsonb not null,
  token uuid not null default gen_random_uuid(),
  verified boolean not null default false,
  created_at timestamptz not null default now()
);
