-- YUKINO core schema. Run with the Supabase CLI or SQL editor.
create extension if not exists btree_gist;

create type gender as enum ('male','female');
create type booking_status as enum ('requested','pending_payment','confirmed','checked_in','checked_out','cancelled');
create type enquiry_status as enum ('new','contacted','follow_up','converted','closed');
create type payment_kind as enum ('rent','advance','deposit','charge','refund');
create type payment_status as enum ('pending','verified','failed','refunded');

create table properties (id uuid primary key default gen_random_uuid(), slug text unique not null, name text not null,
  security_deposit numeric(10,2) check (security_deposit >= 0),  -- null = not decided
  charges jsonb not null default '[]');
create table admin_profiles (user_id uuid primary key references auth.users on delete cascade, full_name text, role text not null default 'staff' check (role in ('owner','staff')));

create table room_types (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties on delete cascade,
  slug text not null, name text not null, occupancy int not null check (occupancy between 1 and 4), description text not null default '',
  monthly_rent numeric(10,2) check (monthly_rent > 0), sort int not null default 0, unique (property_id, slug));
create table flats (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties on delete cascade,
  label text not null, unique (property_id, label));
create table rooms (id uuid primary key default gen_random_uuid(), flat_id uuid not null references flats on delete cascade,
  room_type_id uuid not null references room_types, gender gender not null, label text not null, active boolean not null default true, unique (flat_id, label));
create table beds (id uuid primary key default gen_random_uuid(), room_id uuid not null references rooms on delete cascade,
  label text not null, active boolean not null default true, unique (room_id, label));
create table amenities (id uuid primary key default gen_random_uuid(), name text unique not null, description text, icon text);
create table room_amenities (room_type_id uuid references room_types on delete cascade, amenity_id uuid references amenities on delete cascade, primary key (room_type_id, amenity_id));

create table offers (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties on delete cascade,
  name text not null, months int not null check (months > 1), discount_percent numeric(5,2) not null check (discount_percent between 0 and 100),
  active boolean not null default true, valid_from date, valid_until date, room_type_slugs text[], conditions text);

create table customers (id uuid primary key default gen_random_uuid(), name text not null, phone text not null, email text not null,
  gender gender not null, emergency_contact text, created_at timestamptz not null default now());
create table bookings (id uuid primary key default gen_random_uuid(), code text unique not null,
  property_id uuid not null references properties, customer_id uuid not null references customers, room_type_id uuid not null references room_types,
  gender gender not null, check_in date not null, months int not null check (months > 0), status booking_status not null default 'requested',
  monthly_rent numeric(10,2), discount_percent numeric(5,2) not null default 0, discount_amount numeric(10,2) not null default 0,
  accommodation_amount numeric(10,2), security_deposit numeric(10,2), notes text, created_at timestamptz not null default now());
create index on bookings (status, check_in);

create table booking_allocations (id uuid primary key default gen_random_uuid(), booking_id uuid not null references bookings on delete cascade,
  bed_id uuid not null references beds, stay daterange not null check (not isempty(stay)), active boolean not null default true,
  -- The database itself refuses two live stays on one bed with overlapping dates.
  constraint no_double_booking exclude using gist (bed_id with =, stay with &&) where (active));

create function check_allocation() returns trigger language plpgsql set search_path = public as $$
begin
  if new.active and not exists (select 1 from beds b join rooms r on r.id = b.room_id join bookings k on k.id = new.booking_id
      where b.id = new.bed_id and b.active and r.active and r.gender = k.gender and r.room_type_id = k.room_type_id
        and k.status not in ('cancelled','checked_out')) then
    raise exception 'Bed does not match this booking (gender, sharing type or status)';
  end if;
  return new;
end $$;
create trigger check_allocation before insert or update on booking_allocations for each row execute function check_allocation();

create function release_beds() returns trigger language plpgsql set search_path = public as $$
begin
  if new.status = 'cancelled' then update booking_allocations set active = false where booking_id = new.id; end if;
  return new;
end $$;
create trigger release_beds after update of status on bookings for each row execute function release_beds();

create table payments (id uuid primary key default gen_random_uuid(), booking_id uuid not null references bookings, kind payment_kind not null,
  amount numeric(10,2) not null check (amount > 0), status payment_status not null default 'pending', created_at timestamptz not null default now());
create table payment_transactions (id uuid primary key default gen_random_uuid(), payment_id uuid not null references payments on delete cascade,
  gateway_order_id text unique, gateway_payment_id text unique, raw jsonb, created_at timestamptz not null default now());
create table deposits (id uuid primary key default gen_random_uuid(), booking_id uuid not null references bookings, amount numeric(10,2) not null check (amount >= 0), refunded_amount numeric(10,2) not null default 0 check (refunded_amount between 0 and amount));
create table check_ins (booking_id uuid primary key references bookings, at timestamptz not null default now(), notes text);
create table check_outs (booking_id uuid primary key references bookings, at timestamptz not null default now(), notes text);
create table enquiries (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties, name text not null, phone text not null,
  email text not null, sharing text, gender gender not null, check_in date, message text, status enquiry_status not null default 'new', admin_notes text, created_at timestamptz not null default now());
create table gallery_categories (id uuid primary key default gen_random_uuid(), name text unique not null, sort int not null default 0);
create table gallery (id uuid primary key default gen_random_uuid(), category_id uuid not null references gallery_categories, room_type_id uuid references room_types, path text not null, caption text not null, sort int not null default 0);
create table food_information (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties, meal text not null, description text, timing text, charge_note text);
create table water_treatment_information (property_id uuid primary key references properties, content jsonb not null default '{}');
create table water_test_reports (id uuid primary key default gen_random_uuid(), property_id uuid not null references properties, tested_on date not null, lab text not null, file_path text not null, published boolean not null default false);
create table website_content (property_id uuid references properties, key text, value jsonb not null, primary key (property_id, key));
create table faqs (id uuid primary key default gen_random_uuid(), question text not null, answer text not null, sort int not null default 0);
create table policies (slug text primary key, title text not null, body text not null, published boolean not null default false);
create table notifications (id uuid primary key default gen_random_uuid(), kind text not null, payload jsonb not null, read boolean not null default false, created_at timestamptz not null default now());

-- Row level security: everything is closed; only listed admins get table access.
-- The public site goes through the security definer functions below.
create function is_admin() returns boolean language sql stable security definer set search_path = public as
  $$ select exists (select 1 from admin_profiles where user_id = auth.uid()) $$;

do $$ declare t text; begin
  for t in select tablename from pg_tables where schemaname = 'public' loop
    execute format('alter table public.%I enable row level security', t);
    if t <> 'admin_profiles' then
      execute format('create policy admin_all on public.%I for all to authenticated using (is_admin()) with check (is_admin())', t);
    end if;
  end loop;
end $$;
create policy own_profile on admin_profiles for select to authenticated using (user_id = auth.uid());

create function free_bed_count(p_property uuid, p_gender gender, p_type uuid, p_stay daterange) returns int
language sql stable security definer set search_path = public as $$
  select count(*)::int from beds b join rooms r on r.id = b.room_id join flats f on f.id = r.flat_id
  where f.property_id = p_property and b.active and r.active and r.gender = p_gender and r.room_type_id = p_type
    and not exists (select 1 from booking_allocations a where a.bed_id = b.id and a.active and a.stay && p_stay)
$$;
revoke execute on function free_bed_count from public, anon, authenticated;

create function stay_range(p_check_in date, p_months int) returns daterange language sql immutable as
  $$ select daterange(p_check_in, (p_check_in + make_interval(months => p_months))::date) $$;

create function available_beds(p_slug text, p_gender gender, p_room_type text, p_check_in date, p_months int) returns int
language sql stable security definer set search_path = public as $$
  select free_bed_count(p.id, p_gender, t.id, stay_range(p_check_in, p_months))
  from properties p join room_types t on t.property_id = p.id
  where p.slug = p_slug and t.slug = p_room_type and p_months in (1,3,6) and p_check_in >= (now() at time zone 'Asia/Kolkata')::date
$$;

create function public_catalog(p_slug text) returns jsonb language sql stable security definer set search_path = public as $$
  select jsonb_build_object('deposit', p.security_deposit, 'charges', p.charges,
    'roomTypes', coalesce((select jsonb_agg(jsonb_build_object('slug', t.slug, 'name', t.name, 'occupancy', t.occupancy, 'description', t.description,
        'monthlyRent', t.monthly_rent, 'images', '[]'::jsonb,
        'amenities', coalesce((select jsonb_agg(a.name order by a.name) from room_amenities ra join amenities a on a.id = ra.amenity_id where ra.room_type_id = t.id), '[]'),
        'availableBeds', free_bed_count(p.id, 'male', t.id, stay_range(current_date, 1)) + free_bed_count(p.id, 'female', t.id, stay_range(current_date, 1))
      ) order by t.sort) from room_types t where t.property_id = p.id), '[]'),
    'offers', coalesce((select jsonb_agg(jsonb_build_object('id', o.id, 'name', o.name, 'months', o.months, 'discountPercent', o.discount_percent,
        'active', o.active, 'validUntil', o.valid_until, 'roomTypes', o.room_type_slugs) order by o.months)
      from offers o where o.property_id = p.id and o.active and coalesce(o.valid_from <= current_date, true) and coalesce(o.valid_until >= current_date, true)), '[]'))
  from properties p where p.slug = p_slug
$$;

create function create_enquiry(p_slug text, p_name text, p_phone text, p_email text, p_sharing text, p_gender gender, p_check_in date, p_message text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if length(trim(p_name)) not between 2 and 80 or length(p_phone) > 20 or p_phone !~ '[0-9]{10}' or length(p_email) > 120 or p_email !~ '^[^@ ]+@[^@ ]+\.[^@ ]+$' or length(coalesce(p_message,'')) > 1000 then
    raise exception 'Check your name, mobile number, email and message';
  end if;
  insert into enquiries (property_id, name, phone, email, sharing, gender, check_in, message)
  select id, trim(p_name), p_phone, p_email, p_sharing, p_gender, p_check_in, p_message from properties where slug = p_slug returning id into v_id;
  if v_id is null then raise exception 'Unknown property'; end if;
  return v_id;
end $$;

-- A request holds no bed. Staff allot one, and the exclusion constraint guards that step.
-- Price is worked out here; nothing money-related is accepted from the browser.
create function create_booking_request(p_slug text, p_gender gender, p_room_type text, p_check_in date, p_months int,
  p_name text, p_phone text, p_email text, p_emergency text, p_notes text)
returns jsonb language plpgsql security definer set search_path = public as $$
declare v_p properties; v_t room_types; v_pct numeric := 0; v_cust uuid; v_code text; v_regular numeric; v_disc numeric;
begin
  if p_months not in (1,3,6) or p_check_in < (now() at time zone 'Asia/Kolkata')::date then raise exception 'Invalid dates'; end if;
  if length(trim(p_name)) not between 2 and 80 or length(p_phone) > 20 or p_phone !~ '[0-9]{10}' or length(p_email) > 120 or p_email !~ '^[^@ ]+@[^@ ]+\.[^@ ]+$' or length(coalesce(p_notes,'')) > 1000 or length(coalesce(p_emergency,'')) > 20 then
    raise exception 'Check your contact details';
  end if;
  select * into v_p from properties where slug = p_slug;
  select * into v_t from room_types where property_id = v_p.id and slug = p_room_type;
  if v_t.id is null then raise exception 'Unknown room type'; end if;
  if free_bed_count(v_p.id, p_gender, v_t.id, stay_range(p_check_in, p_months)) = 0 then raise exception 'No beds free for these dates'; end if;
  select coalesce(max(discount_percent), 0) into v_pct from offers where property_id = v_p.id and active and months = p_months
    and coalesce(valid_from <= current_date, true) and coalesce(valid_until >= current_date, true)
    and (room_type_slugs is null or p_room_type = any(room_type_slugs));
  v_regular := v_t.monthly_rent * p_months;       -- stays null while the rent is unpublished
  v_disc := coalesce(round(v_regular * v_pct / 100), 0);
  insert into customers (name, phone, email, gender, emergency_contact) values (trim(p_name), p_phone, p_email, p_gender, p_emergency) returning id into v_cust;
  v_code := 'YK-' || upper(substr(replace(gen_random_uuid()::text, '-', ''), 1, 8));
  insert into bookings (code, property_id, customer_id, room_type_id, gender, check_in, months, monthly_rent, discount_percent, discount_amount, accommodation_amount, security_deposit, notes)
  values (v_code, v_p.id, v_cust, v_t.id, p_gender, p_check_in, p_months, v_t.monthly_rent, v_pct, v_disc, v_regular - v_disc, v_p.security_deposit, p_notes);
  return jsonb_build_object('code', v_code, 'status', 'requested');
end $$;
