-- Client requirements: flat features and building facilities. Safe to run more than once.
insert into amenities (name) values
 ('Washing machine in every flat'),('Refrigerator in every flat'),('Hall in every flat to sit and relax'),('Glass-view balcony'),
 ('Lift'),('Rooftop gym'),('Designated working space'),('Rooftop dining hall with scenic view and cafe-style seating')
on conflict (name) do nothing;
insert into room_amenities (room_type_id, amenity_id)
select t.id, a.id from room_types t cross join amenities a on conflict do nothing;