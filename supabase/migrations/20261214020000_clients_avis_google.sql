create table if not exists public.clients_avis (
  id uuid primary key default gen_random_uuid(),
  nom text not null,
  email text not null,
  created_at timestamptz not null default now(),
  avis_envoye_at timestamptz,
  avis_en_cours boolean not null default false
);
alter table public.clients_avis enable row level security;
create policy "Admins manage clients avis" on public.clients_avis
for all to authenticated
using (public.has_role(auth.uid(), 'admin'))
with check (public.has_role(auth.uid(), 'admin'));
