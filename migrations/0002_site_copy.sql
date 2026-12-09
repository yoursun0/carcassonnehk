create table if not exists site_copy (
  id text primary key,
  body jsonb not null,
  owner_user_id text,
  owner_email text,
  updated_at timestamptz not null default now()
);
