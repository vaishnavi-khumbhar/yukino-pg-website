\set ON_ERROR_STOP on
update room_types set monthly_rent = 12000 where slug = 'double';  -- test figure only
insert into flats (property_id, label) select id, 'T1' from properties;
insert into rooms (flat_id, room_type_id, gender, label) select f.id, t.id, 'female', 'A' from flats f, room_types t where t.slug = 'double';
insert into beds (room_id, label) select id, '1' from rooms;

do $$
declare d date := current_date + 10; b1 uuid; b2 uuid; bed uuid; r jsonb;
begin
  assert available_beds('yukino-hinjawadi','female','double',d,3) = 1, 'one bed free';
  assert available_beds('yukino-hinjawadi','male','double',d,3) = 0, 'gender filter';
  r := create_booking_request('yukino-hinjawadi','female','double',d,3,'Test One','9876543210','a@example.com',null,null);
  select id into b1 from bookings where code = r->>'code';
  assert (select accommodation_amount = 28800 and discount_amount = 7200 and status = 'requested' from bookings where id = b1), '3-month price';
  r := create_booking_request('yukino-hinjawadi','female','double',d,6,'Test Two','9876543211','b@example.com',null,null);
  select id into b2 from bookings where code = r->>'code';
  assert (select accommodation_amount = 50400 from bookings where id = b2), '6-month price';
  select id into bed from beds;
  insert into booking_allocations (booking_id, bed_id, stay) values (b1, bed, stay_range(d,3));
  begin
    insert into booking_allocations (booking_id, bed_id, stay) values (b2, bed, stay_range(d + 30,6));
    raise exception 'DOUBLE BOOKING ALLOWED';
  exception when exclusion_violation then null;
  end;
  assert available_beds('yukino-hinjawadi','female','double',d,1) = 0, 'allocated bed not free';
  insert into booking_allocations (booking_id, bed_id, stay) values (b2, bed, stay_range((d + interval '3 months')::date,6));  -- back to back is fine
  update bookings set status = 'cancelled' where id in (b1, b2);
  assert available_beds('yukino-hinjawadi','female','double',d,6) = 1, 'cancel releases bed';
end $$;

-- A visitor with the public key must not read customer data, even though table grants exist.
set role anon;
do $$ begin
  assert (select count(*) from customers) = 0, 'anon can read customers';
  assert (select count(*) from bookings) = 0, 'anon can read bookings';
  assert public_catalog('yukino-hinjawadi') -> 'roomTypes' is not null, 'catalog readable';
  begin perform free_bed_count(null,'male',null,null); raise exception 'internal function exposed';
  exception when insufficient_privilege then null; end;
end $$;
reset role;
select 'ALL DATABASE TESTS PASSED' as result;
set role anon;
select create_enquiry('yukino-hinjawadi','Popup Lead','9876543210',null,null,'female',null,'') is not null as quick_enquiry_without_email;
reset role;
select 'ENQUIRY TEST PASSED' as result;
