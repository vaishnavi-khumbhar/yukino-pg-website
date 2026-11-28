-- Facts from the brief only. No prices, flats-to-sharing mapping or bed inventory: add those from real records.
insert into properties (slug, name) values ('yukino-hinjawadi', 'YUKINO Hinjawadi Phase 1');
insert into room_types (property_id, slug, name, occupancy, sort, description)
select p.id, v.* from properties p, (values
 ('single','Single Sharing',1,1,'Enjoy greater privacy and personal space with our single-sharing accommodation in Hinjawadi. Ideal for students and working professionals who prefer a peaceful and independent living experience.'),
 ('double','Double Sharing',2,2,'Our double-sharing rooms offer a comfortable balance between privacy, affordability and social living.'),
 ('triple','Triple Sharing',3,3,'Our triple-sharing rooms are designed for residents who prefer a social living experience while enjoying essential modern facilities.'),
 ('four','Four Sharing',4,4,'Our four-sharing rooms are designed for residents looking for comfortable accommodation at an affordable monthly rent.')) v
where p.slug = 'yukino-hinjawadi';
insert into amenities (name) values ('Fully furnished room'),('Air conditioning'),('High-speed Wi-Fi'),('CCTV surveillance'),('Housekeeping'),('Power backup'),('Purified drinking water'),('Food facility available'),('Parking facility'),('Washing machine in every flat'),('Refrigerator in every flat'),('Hall in every flat to sit and relax'),('Glass-view balcony'),('Lift'),('Rooftop gym'),('Designated working space'),('Rooftop dining hall with scenic view and cafe-style seating');
insert into room_amenities select t.id, a.id from room_types t cross join amenities a;
insert into offers (property_id, name, months, discount_percent) select id, '3-Month Stay', 3, 20 from properties union all select id, '6-Month Stay', 6, 30 from properties;
insert into gallery_categories (name) values ('Rooms'),('Interiors'),('Common Areas'),('Dining'),('Facilities'),('Water Treatment'),('Property');