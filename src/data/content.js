// Content supplied in the brief. Used as demo data until Supabase is connected.
// Unknown values are null on purpose. Do not fill them with guesses.
export const STARTING_RENT = 12000;

const shared = [
  "Fully furnished room", "Air conditioning", "High-speed Wi-Fi", "CCTV surveillance", "Housekeeping", "Power backup", "Purified drinking water", "Food facility available", "Parking facility",
  // Client requirements: flat features and building facilities.
  "Washing machine in every flat", "Refrigerator in every flat", "Hall in every flat to sit and relax", "Glass-view balcony",
  "Lift", "Rooftop gym", "Designated working space", "Rooftop dining hall with scenic view and cafe-style seating",
];

export const roomTypes = [
  { slug: "single", name: "Single Sharing", occupancy: 1, monthlyRent: null,
    description: "Enjoy greater privacy and personal space with our single-sharing accommodation in Hinjawadi. Ideal for students and working professionals who prefer a peaceful and independent living experience." },
  { slug: "double", name: "Double Sharing", occupancy: 2, monthlyRent: null,
    description: "Our double-sharing rooms offer a comfortable balance between privacy, affordability and social living." },
  { slug: "triple", name: "Triple Sharing", occupancy: 3, monthlyRent: null,
    description: "Our triple-sharing rooms are designed for residents who prefer a social living experience while enjoying essential modern facilities." },
  { slug: "four", name: "Four Sharing", occupancy: 4, monthlyRent: null,
    description: "Our four-sharing rooms are designed for residents looking for comfortable accommodation at an affordable monthly rent." },
].map((r) => ({ ...r, amenities: shared, images: [] }));

export const offers = [
  { id: "plan-3", name: "3-Month Stay", months: 3, discountPercent: 20, active: true, validUntil: null, roomTypes: null },
  { id: "plan-6", name: "6-Month Stay", months: 6, discountPercent: 30, active: true, validUntil: null, roomTypes: null },
];

export const offerTerms = [
  "The discount applies to accommodation rent only.",
  "Security deposit and additional charges are separate.",
  "Advance payment for the full plan is required to get the offer.",
  "Cancellation and early-exit policies apply.",
];

// [icon key, title, text, group]. Groups are listed in amenityGroups below.
export const amenities = [
  ["bed", "Fully furnished rooms", "Move in with your bags. The furniture is already there.", "flat"],
  ["ac", "Air conditioning", "AC rooms for Pune's warmer months.", "flat"],
  ["layout", "1 hall and 2 bedrooms", "Every flat has one hall and two bedrooms.", "flat"],
  ["twobeds", "2 beds in every bedroom", "Each bedroom has only 2 beds.", "flat"],
  ["washer", "Washing machine in every flat", "Every flat has its own washing machine. There is no common laundry facility.", "flat"],
  ["fridge", "Refrigerator in every flat", "Keep your food and drinks fresh in your own flat.", "flat"],
  ["hall", "Hall in every flat", "A hall to sit and relax in, apart from your bedrooms.", "flat"],
  ["balcony", "Glass-view balcony", "Step out onto a balcony with a glass view.", "flat"],
  ["lift", "Lift", "A lift is available in the building.", "building"],
  ["gym", "Rooftop gym", "Work out on the rooftop without leaving the building.", "building"],
  ["work", "Designated working space", "A space set aside for work and study.", "building"],
  ["dining", "Rooftop dining hall", "Eat in a rooftop dining hall with a scenic view and cafe-style seating. Not a common dining hall with just tables and chairs.", "building"],
  ["wifi", "High-speed Wi-Fi", "For classes, work calls and evenings off.", "daily"],
  ["cctv", "CCTV surveillance", "24/7 CCTV surveillance on the property.", "daily"],
  ["clean", "Housekeeping", "Help keeping your living space clean.", "daily"],
  ["power", "Power backup", "Backup supply for when the grid goes out.", "daily"],
  ["parking", "Parking facility", "Parking available on the property.", "daily"],
  ["water", "Purified drinking water", "Treated water for everyday use.", "daily"],
];

export const amenityGroups = [
  ["flat", "Inside every flat", "Each flat has one hall and two bedrooms, with only 2 beds in each bedroom. It also has its own washing machine, refrigerator and balcony."],
  ["building", "Around the building", "Shared spaces for staying fit, working and eating well."],
  ["daily", "Everyday comforts", "The basics that keep daily life running smoothly."],
];

// Shown on the home page. The full list is on the Amenities page.
export const featuredAmenities = ["bed", "layout", "twobeds", "washer", "fridge", "hall", "balcony", "lift", "gym", "work", "dining", "wifi"];


export const meals = [
  { name: "Breakfast", note: "A start to the day before class or work.", timing: null },
  { name: "Lunch", note: "A midday meal without the cooking.", timing: null },
  { name: "Dinner", note: "A warm meal when you get back.", timing: null },
];

export const values = [
  ["Cleanliness", "Clean and well-maintained spaces for comfortable everyday living."],
  ["Clear pricing", "Simple, transparent pricing without confusing surprises."],
  ["Respect", "A welcoming environment where every resident feels comfortable and respected."],
  ["Quick support", "Responsive assistance whenever you need help."],
];

export const about = [
  "Finding a place to live shouldn't be the hardest part of moving to Pune.",
  "YUKINO is a premium PG and co-living accommodation in Hinjawadi Phase 1, designed for students and working professionals looking for comfortable, fully furnished rooms without the daily hassles of managing a home.",
  "YUKINO was started in 2026 with a simple idea: finding a comfortable place to live in Pune should feel easy.",
  "We wanted to create more than just a place to stay. YUKINO is designed as a modern living space where students and working professionals can enjoy furnished rooms, essential amenities, food, cleanliness and responsive support, all under one roof.",
  "From choosing the right sharing option to settling into your new room, our goal is to make everyday living simpler, more comfortable and more convenient.",
];

export const faqs = [
  ["What types of rooms are available at YUKINO?", "YUKINO offers Single Sharing, Double Sharing, Triple Sharing and Four Sharing."],
  ["What is the starting rent at YUKINO?", "The starting accommodation rent is ₹12,000 per month. Actual pricing depends on the selected sharing option."],
  ["Who can stay at YUKINO?", "YUKINO provides accommodation for male and female students and working professionals."],
  ["Are the rooms fully furnished?", "Yes. YUKINO provides fully furnished accommodation along with facilities such as AC, Wi-Fi, housekeeping, CCTV surveillance and power backup."],
  ["How is each flat laid out?", "Every flat has 1 hall and 2 bedrooms. Each bedroom has only 2 beds."],
  ["What is inside each flat?", "Every flat has 1 hall, 2 bedrooms with only 2 beds in each, its own washing machine, a refrigerator, a hall where you can sit and relax apart from the bedrooms, and a glass-view balcony."],
  ["Is there a common laundry facility?", "No. Every flat has its own washing machine, so there is no common laundry facility."],
  ["Is there a lift?", "Yes. A lift is available in the building."],
  ["What facilities does the building have?", "YUKINO has a rooftop gym, a rooftop dining hall with a scenic view and cafe-style seating, and a designated working space. The dining hall is not a common hall with just tables and chairs."],
  ["Is food available at YUKINO?", "Yes. YUKINO provides food facilities including breakfast, lunch and dinner."],
  ["Can I check bed availability before booking?", "Yes. Customers can select accommodation, sharing type and check-in date to check available beds."],
  ["What discounts are available for long-term stays?", "The 3-month plan offers 20% off, while the 6-month plan offers 30% off on accommodation rent, subject to applicable terms."],
  ["Is a security deposit required?", "Yes. Security deposit is collected separately from accommodation rent and is not included in promotional discounts."],
  ["Can I contact YUKINO directly before booking?", "Yes. Customers can contact YUKINO through WhatsApp or phone for availability, pricing and booking assistance."],
];

export const water = ["Advanced water treatment plant", "Purified water supply", "Water quality management", "Regular water quality testing", "Hygienic water for daily use"];

export const nearby = ["IT parks and corporate offices", "Colleges and educational institutions", "Bus stops", "Metro connectivity, where applicable", "Hospitals", "Restaurants", "Shopping areas"];

export const galleryCategories = ["Rooms", "Interiors", "Common Areas", "Dining", "Facilities", "Water Treatment", "Property"];