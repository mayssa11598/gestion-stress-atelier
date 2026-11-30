-- Schéma Supabase pour l'atelier :
-- "Gestion du stress : Comment transformer la pression en énergie positive"

create extension if not exists "pgcrypto";

create table if not exists public.responses (
  id uuid primary key default gen_random_uuid(),
  pseudo text not null,
  answers jsonb not null,
  archetype text not null,
  emoji text not null,
  mastery_score int4 not null check (mastery_score >= 0 and mastery_score <= 100),
  dominant_traits text[] not null default '{}',
  character_analysis text not null,
  natural_strength text not null,
  blind_spot text not null,
  positive_energy_action text not null,
  created_at timestamptz not null default now()
);

-- Index pour trier rapidement les réponses les plus récentes sur /screen
create index if not exists responses_created_at_idx
  on public.responses (created_at desc);

-- Activation de Row Level Security (RLS)
alter table public.responses enable row level security;

-- Lecture publique (nécessaire pour le mur temps réel /screen)
create policy "Allow public read access"
  on public.responses
  for select
  to anon, authenticated
  using (true);

-- Insertion publique (nécessaire pour les participants sur /)
create policy "Allow public insert access"
  on public.responses
  for insert
  to anon, authenticated
  with check (true);

-- Suppression publique (utilisée uniquement par le bouton de réinitialisation protégé par PIN sur /screen)
create policy "Allow public delete access"
  on public.responses
  for delete
  to anon, authenticated
  using (true);

-- Activation de Supabase Realtime sur la table responses
alter publication supabase_realtime add table public.responses;
