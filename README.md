# YUKINO™ website (Phase 1)

## Run it
    npm install
    cp .env.example .env     # optional; blank = demo mode
    npm run dev
    npm test                 # pricing rules

## Status
| Area | State |
|---|---|
| Public pages (home, about, rooms, room details, offers, amenities, food, gallery, location, water, booking, confirmation, contact, FAQ, 3 policy pages) | Built |
| Pricing calculator | Built and unit tested |
| Booking steps and request | Built; demo mode until Supabase is connected |
| Database schema, RLS, double-booking protection | Built; tested on plain PostgreSQL with a stand-in `auth` schema, not on a Supabase project |
| Room types, prices, offers, availability | Read from the database when connected |
| FAQ, food, water, policies, gallery, amenities, contact text | Still in code (`src/data`, `.env`); tables exist but are not wired |
| Admin login and the 12 admin screens | Not built (Phase 2) |
| Razorpay with server-side verification, email and WhatsApp confirmation | Not built (Phase 3) |
| SEO: titles, descriptions, basic Open Graph, robots.txt, sitemap template | Partial. Canonical URLs, structured data, prerendering, analytics need the domain and address (Phase 4) |
| Availability calendar, testimonials | Not built. No real testimonials have been supplied |

## Verification note
npm packages could not be installed where this was written. The code was bundled and browser-tested
with stand-ins for react-router-dom, framer-motion, react-hook-form, @hookform/resolvers and
lucide-react. **`npm install && npm run build` with the real packages has not been run.** Do that first.
The Supabase REST calls in `src/services/api.js` have not been run against a live project.

## Connect Supabase
1. Create a project. Run `supabase/migrations/0001_init.sql`, then `supabase/seed.sql`.
2. Put the project URL and anon key in `.env`.
3. Enter real room rents, deposit, flats, rooms and beds. None are seeded, so availability is 0 until then.
4. For staff access, create a user in Authentication, then:
   `insert into admin_profiles (user_id, role) values ('<user uuid>', 'owner');`
5. Until the admin screens exist, manage data and allot beds in the Supabase table editor
   (`booking_allocations`; overlapping stays on one bed are rejected).

## Hosting
Set the host to serve `index.html` for all routes (single-page app).

## Before launch
- Add rate limiting or CAPTCHA to the enquiry and booking functions; they are public.
- "Monthly" bookings are stored as one month. Agree how rolling stays are extended.
- FAQ and policy text mention 20% / 30%. Update it if the offers change.
- Replace draft policy pages with management's wording.

## Needed from the client
- Rent per sharing type, security deposit, additional charges
- How the 36 1BHK flats are split across single / double / triple / four sharing, and male / female
- Address, Google Maps link, phone, WhatsApp, email
- Photos, water test reports
- Food timings, and whether food is included in rent
- Cancellation, refund and early-exit rules

## Photos
Put files in `public/images/` (names listed in `public/images/README.txt`). Missing photos show an illustration.

## Enquiry popup
Opens from "Enquire now" and once per visit after 5 minutes (`POPUP_DELAY_MS` in `src/config/site.js`).
When using Supabase, also run `supabase/migrations/0002_quick_enquiry.sql`.

## WhatsApp
`910000000000` is a dummy. Set `VITE_WHATSAPP_NUMBER` before launch.
