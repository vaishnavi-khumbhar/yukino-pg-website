-- The quick enquiry popup does not ask for an email address.
alter table enquiries alter column email drop not null;

create or replace function create_enquiry(p_slug text, p_name text, p_phone text, p_email text, p_sharing text, p_gender gender, p_check_in date, p_message text)
returns uuid language plpgsql security definer set search_path = public as $$
declare v_id uuid;
begin
  if length(trim(p_name)) not between 2 and 80 or length(p_phone) > 20 or p_phone !~ '[0-9]{10}' or (p_email is not null and (length(p_email) > 120 or p_email !~ '^[^@ ]+@[^@ ]+\.[^@ ]+$')) or length(coalesce(p_message,'')) > 1000 then
    raise exception 'Check your name, mobile number, email and message';
  end if;
  insert into enquiries (property_id, name, phone, email, sharing, gender, check_in, message)
  select id, trim(p_name), p_phone, p_email, p_sharing, p_gender, p_check_in, p_message from properties where slug = p_slug returning id into v_id;
  if v_id is null then raise exception 'Unknown property'; end if;
  return v_id;
end $$;
