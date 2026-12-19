create table if not exists public.products (
  id text primary key,
  slug text not null unique,
  name text not null,
  category text not null,
  wellness text[] not null default '{}',
  price numeric(12, 2) not null check (price >= 0),
  rating numeric(2, 1) not null default 0 check (rating >= 0 and rating <= 5),
  reviews integer not null default 0 check (reviews >= 0),
  badge text not null default '',
  image text not null,
  summary text not null,
  details text[] not null default '{}',
  ingredients text[] not null default '{}',
  availability text not null check (availability in ('In stock', 'Limited stock'))
);

create table if not exists public.treatments (
  id text primary key,
  name text not null,
  category text not null,
  price numeric(12, 2) not null check (price >= 0),
  summary text not null
);

create table if not exists public.distributors (
  id text primary key,
  name text not null,
  country text not null,
  city text not null,
  address text not null,
  phone text not null
);

create table if not exists public.faqs (
  id text primary key,
  question text not null,
  answer text not null,
  category text not null
);

create table if not exists public.testimonials (
  id text primary key,
  name text not null,
  location text not null,
  quote text not null
);

alter table public.products enable row level security;
alter table public.treatments enable row level security;
alter table public.distributors enable row level security;
alter table public.faqs enable row level security;
alter table public.testimonials enable row level security;

grant select on public.products, public.treatments, public.distributors, public.faqs, public.testimonials to anon, authenticated;

drop policy if exists "Public can read products" on public.products;
create policy "Public can read products" on public.products for select using (true);
drop policy if exists "Public can read treatments" on public.treatments;
create policy "Public can read treatments" on public.treatments for select using (true);
drop policy if exists "Public can read distributors" on public.distributors;
create policy "Public can read distributors" on public.distributors for select using (true);
drop policy if exists "Public can read faqs" on public.faqs;
create policy "Public can read faqs" on public.faqs for select using (true);
drop policy if exists "Public can read testimonials" on public.testimonials;
create policy "Public can read testimonials" on public.testimonials for select using (true);

insert into public.products (id, slug, name, category, wellness, price, rating, reviews, badge, image, summary, details, ingredients, availability) values
('p1', 'oligocaps-capsules', 'Oligocaps Capsules', 'Capsules', array['Men''s Wellness'], 9500, 4.8, 120, 'Featured', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80', 'A herbal supplement listed by AfrOganiks for male reproductive wellness support.', array['Designed for adult wellness routines.', 'Use according to product guidance and speak with a qualified professional where appropriate.', 'If symptoms persist or you are pregnant, consult your physician for advice.'], '{}', 'In stock'),
('p2', 'afroganiks-bitters', 'Afroganiks Bitters', 'Bitters', array['Digestive Wellness', 'General Wellness'], 3500, 4.7, 96, 'Popular', 'https://images.unsplash.com/photo-1611073615830-8f6e1f4d3d0f?auto=format&fit=crop&w=900&q=80', 'A zero-alcohol natural bitters product listed by AfrOganiks and approved by NAFDAC.', array['Made in Nigeria.', 'Pack size: 200ml.', 'Store in a cool dry place and keep out of the reach of children.'], array['Cinnamon extract', 'Piper nigrum extract'], 'In stock'),
('p3', 'greenolax-capsules', 'Greenolax Capsules', 'Capsules', array['Digestive Wellness', 'General Wellness'], 5000, 4.6, 74, '', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80', 'A capsule product from AfrOganiks'' natural wellness catalogue.', array['Created for general wellness support.', 'Follow packaging directions.', 'Keep product sealed and stored properly.'], '{}', 'In stock'),
('p4', 'prostagen-herbal-capsules', 'Prostagen Herbal Capsules', 'Capsules', array['Men''s Wellness'], 9500, 4.7, 81, '', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80', 'A men''s wellness capsule product listed in the AfrOganiks catalogue.', array['Designed as part of adult men''s wellness routines.', 'Do not use this website as a diagnosis tool.', 'Speak with a qualified healthcare professional when needed.'], '{}', 'Limited stock'),
('p5', 'freeflow-herbal-capsule-for-women', 'FreeFlow Herbal Capsule', 'Capsules', array['Women''s Wellness'], 8500, 4.8, 108, 'Best Seller', 'https://images.unsplash.com/photo-1587854692152-cbe660dbde88?auto=format&fit=crop&w=900&q=80', 'A women''s wellness capsule product available from AfrOganiks.', array['For adult wellness use.', 'Follow product directions carefully.', 'Stop use and seek professional guidance where appropriate.'], '{}', 'In stock'),
('p6', 'afroganiks-wellness-tea', 'Afroganiks Wellness Tea', 'Tea', array['General Wellness'], 10980, 4.5, 52, '', 'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=900&q=80', 'A natural wellness tea listed in AfrOganiks'' shop.', array['Created for gentle wellness routines.', 'Prepare according to packaging instructions.', 'Keep sealed between uses.'], '{}', 'In stock')
on conflict (id) do nothing;

insert into public.treatments (id, name, category, price, summary) values
('t1', 'Azoospermia', 'Men''s Wellness', 81999, 'Explore available AfrOganiks wellness solutions and product kits for this topic.'),
('t2', 'Low-sperm Count', 'Men''s Wellness', 45000, 'Browse information and product support without treating the site as diagnosis.'),
('t3', 'High-Prolactin', 'Women''s Wellness', 75000, 'Learn about relevant wellness information and speak with a professional where appropriate.'),
('t4', 'Candidiasis', 'General Wellness', 30000, 'See available treatment-oriented products and care guidance from AfrOganiks.'),
('t5', 'High Blood Pressure', 'General Wellness', 73799, 'Explore product information and always follow qualified medical advice.'),
('t6', 'Anuovulation / Lack of Ovulation', 'Women''s Wellness', 45000, 'Review AfrOganiks wellness solutions for reproductive wellness topics.')
on conflict (id) do nothing;

insert into public.distributors (id, name, country, city, address, phone) values
('d1', 'AfrOganiks HeadQuarters', 'Nigeria', 'Owerri', 'No. 1 Afroganiks Avenue, Chevron Road, Orogwe, Owerri, Imo State, Nigeria.', '+2348107057055'),
('d2', 'AfrOganiks Lagos Office', 'Nigeria', 'Lagos', 'Omotola Plaza, Afolabi Aina Street, Allen, Ikeja, Lagos, Nigeria.', '+2348103886962'),
('d3', 'Okota Partner Pickup', 'Nigeria', 'Lagos', '41/44 Okota Road by Akiti Bus Stop, Okota, Lagos.', '+2348107057055')
on conflict (id) do nothing;

insert into public.faqs (id, question, answer, category) values
('faq-1', 'What are the prices of your products?', 'Visit the online shop to view current prices for each product.', 'Products'),
('faq-2', 'How can I become a distributor or partner?', 'Use the distributor signup path and follow the instructions. AfrOganiks says the process takes a few minutes.', 'Distributors'),
('faq-3', 'Do you have products for men too?', 'Yes. AfrOganiks lists men''s wellness products such as Oligocaps and related FreeFlow products.', 'Products'),
('faq-4', 'Can I pay online and have products shipped?', 'AfrOganiks states that customers can pay through the online shop and arrange shipping.', 'Orders')
on conflict (id) do nothing;

insert into public.testimonials (id, name, location, quote) values
('testimonial-1', 'Ama K.', 'Lagos', 'The experience felt straightforward and the product packaging made the brand feel serious.'),
('testimonial-2', 'Chinedu M.', 'Abuja', 'I could understand what to buy and where to ask questions before ordering.'),
('testimonial-3', 'Nana Y.', 'Accra', 'The distributor information makes access much easier for customers outside one city.')
on conflict (id) do nothing;

create table if not exists public.admin_products (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  name text not null,
  division text not null check (division in ('nutraceuticals', 'foods', 'biomass', 'cosmetics')),
  category text not null,
  status text not null check (status in ('Available', 'In Development', 'Market Enquiry')),
  summary text not null default '',
  image text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.admin_writeups (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  category text not null,
  status text not null check (status in ('Draft', 'Published')),
  created_at timestamptz not null default now()
);

create table if not exists public.admin_sales (
  id text primary key,
  customer text not null,
  product text not null,
  amount numeric(12, 2) not null check (amount >= 0),
  status text not null check (status in ('Paid', 'Pending')),
  created_at timestamptz not null default now()
);

create table if not exists public.contact_enquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  organisation text not null,
  email text not null,
  telephone text not null,
  enquiry_type text not null,
  subject text not null,
  message text not null,
  consent boolean not null default false,
  created_at timestamptz not null default now()
);

alter table public.admin_products enable row level security;
alter table public.admin_writeups enable row level security;
alter table public.admin_sales enable row level security;
alter table public.contact_enquiries enable row level security;

grant select on public.admin_products to anon, authenticated;
grant insert, update, delete on public.admin_products to authenticated;
drop policy if exists "Public can read admin products" on public.admin_products;
create policy "Public can read admin products" on public.admin_products for select to anon, authenticated using (true);
drop policy if exists "Authenticated admins can manage products" on public.admin_products;
create policy "Authenticated admins can manage products" on public.admin_products for all to authenticated using (true) with check (true);
create policy "Authenticated admins can manage writeups" on public.admin_writeups for all to authenticated using (true) with check (true);
create policy "Authenticated admins can read sales" on public.admin_sales for select to authenticated using (true);
create policy "Anyone can submit contact enquiries" on public.contact_enquiries for insert to anon, authenticated with check (consent = true);

insert into storage.buckets (id, name, public) values ('product-images', 'product-images', true) on conflict (id) do nothing;
create policy "Public can view product images" on storage.objects for select using (bucket_id = 'product-images');
create policy "Authenticated admins can upload product images" on storage.objects for insert to authenticated with check (bucket_id = 'product-images');
create policy "Authenticated admins can update product images" on storage.objects for update to authenticated using (bucket_id = 'product-images');
create policy "Authenticated admins can delete product images" on storage.objects for delete to authenticated using (bucket_id = 'product-images');
