-- 舞礼小屋 shared room: everyone's creatures live in one room.
-- Paste into Supabase → SQL Editor → New query → Run.

-- One row per creature anyone has made.
create table public.creatures (
  id             uuid primary key default gen_random_uuid(),
  created_at     timestamptz not null default now(),
  name           text not null check (char_length(name) between 1 and 16),
  made_with      text not null check (made_with in ('draw', 'photo', 'shapes')),
  body_type      text not null check (body_type in ('limb', 'rigged', 'quad', 'morph')),
  personality    text not null check (char_length(personality) <= 16),
  signature_move text not null check (char_length(signature_move) <= 64),
  -- small WebP/PNG data URL of the drawing or photo (the client shrinks it first)
  image          text not null check (char_length(image) <= 300000),
  -- shapes collage: which piece is the head, arms, legs
  parts          jsonb,
  -- V2Fun 3D model, once credits arrive
  model_url      text check (char_length(model_url) <= 1000),
  -- set to true in the Table Editor to take an inappropriate creature out of the room
  hidden         boolean not null default false
);

-- One row each time a creature learns another creature's signature move.
create table public.learns (
  id         bigint generated always as identity primary key,
  created_at timestamptz not null default now(),
  learner    uuid not null references public.creatures (id) on delete cascade,
  teacher    uuid not null references public.creatures (id) on delete cascade,
  move       text not null check (char_length(move) <= 64),
  unique (learner, teacher),
  check (learner <> teacher)
);

-- Anyone can look and add; nobody can edit or delete from the browser.
alter table public.creatures enable row level security;
alter table public.learns    enable row level security;

create policy "see visible creatures" on public.creatures
  for select using (not hidden);
create policy "add a creature" on public.creatures
  for insert with check (not hidden);
create policy "see learns" on public.learns
  for select using (true);
create policy "record a learn" on public.learns
  for insert with check (true);

-- How many creatures learned each teacher's move ("N 个人学会了你的舞").
create view public.move_popularity with (security_invoker = true) as
  select teacher, move, count(*) as learners
  from public.learns
  group by teacher, move;

-- New creatures and learns appear live for everyone in the room.
alter publication supabase_realtime add table public.creatures, public.learns;


-- ---------- hardening (Technical Director review, 2026-12-10) ----------
-- The browser cleans every row it reads (src/room/schema.js); these checks keep the worst out of the table too.
-- Run this block once after the tables above exist. It is safe to run again.

alter table public.creatures drop constraint if exists creatures_image_shape;
alter table public.creatures add constraint creatures_image_shape
  check (image ~ '^data:image/(png|webp|jpeg);base64,[A-Za-z0-9+/=]+$' and octet_length(image) <= 300000);
alter table public.creatures drop constraint if exists creatures_parts_size;
alter table public.creatures add constraint creatures_parts_size
  check (parts is null or (jsonb_typeof(parts) = 'object' and octet_length(parts::text) <= 8000
    and (not (parts ? 'color') or parts->>'color' ~ '^#[0-9a-fA-F]{6}$')));
alter table public.creatures drop constraint if exists creatures_model_url_https;
alter table public.creatures add constraint creatures_model_url_https
  check (model_url is null or model_url ~ '^https://');
alter table public.creatures drop constraint if exists creatures_signature_shape;
alter table public.creatures add constraint creatures_signature_shape
  check (signature_move ~ '^[a-z0-9_-]{1,40}$');

-- a learned dance: the move id, optionally "~" and the id of the creature whose dance it is
alter table public.learns drop constraint if exists learns_move_shape;
alter table public.learns add constraint learns_move_shape
  check (move ~ '^[a-z0-9_-]{1,40}(~[0-9a-f-]{36})?$');

-- rows are always dated by the server, and the room has a ceiling
create or replace function public.dgr_stamp_creature() returns trigger language plpgsql as $$
begin
  new.created_at := now();
  new.hidden := false;
  if (select count(*) from public.creatures) >= 2000 then raise exception 'the room is full'; end if;
  if (select count(*) from public.creatures where created_at > now() - interval '1 minute') >= 30 then raise exception 'too many arrivals, try again in a minute'; end if;
  return new;
end $$;
drop trigger if exists dgr_stamp_creature on public.creatures;
create trigger dgr_stamp_creature before insert on public.creatures for each row execute function public.dgr_stamp_creature();

create or replace function public.dgr_stamp_learn() returns trigger language plpgsql as $$
begin
  new.created_at := now();
  if (select count(*) from public.learns where created_at > now() - interval '1 minute') >= 120 then raise exception 'too many learns, try again in a minute'; end if;
  return new;
end $$;
drop trigger if exists dgr_stamp_learn on public.learns;
create trigger dgr_stamp_learn before insert on public.learns for each row execute function public.dgr_stamp_learn();


-- ---------- access grants (2026-12-10) ----------
-- Some Supabase projects don't open new tables to the browser automatically: without these lines every
-- read fails with "permission denied for table creatures". The policies above still decide which rows.
-- Safe to run again.
grant usage on schema public to anon, authenticated;
grant select, insert on table public.creatures, public.learns to anon, authenticated;
grant select on table public.move_popularity to anon, authenticated;
