create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 255),
  organization text check (char_length(organization) <= 150),
  subject text not null check (char_length(subject) between 1 and 200),
  message text not null check (char_length(message) between 1 and 5000),
  created_at timestamptz not null default now()
);
create table public.career_applications (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(name) between 1 and 100),
  email text not null check (char_length(email) between 3 and 255),
  skills text not null check (char_length(skills) between 1 and 1000),
  area_of_interest text not null check (char_length(area_of_interest) between 1 and 100),
  portfolio_url text check (char_length(portfolio_url) <= 500),
  message text check (char_length(message) <= 5000),
  created_at timestamptz not null default now()
);
alter table public.contact_messages enable row level security;
alter table public.career_applications enable row level security;
create policy "Anyone can send a contact message" on public.contact_messages for insert to anon, authenticated with check (true);
create policy "Anyone can apply" on public.career_applications for insert to anon, authenticated with check (true);
grant insert on public.contact_messages, public.career_applications to anon, authenticated;