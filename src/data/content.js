// Content supplied in the brief. Used as demo data until Supabase is connected.
// Unknown values are null on purpose. Do not fill them with guesses.
// Client's main advertising point: AC rooms from this monthly price. Change it here and it updates everywhere.
export const STARTING_RENT = 4499;
// AC rooms start at STARTING_RENT. AC usage is billed on top, by meter reading (client instruction).
export const AC_NOTE = "+ AC charges as per meter reading";

const shared = [
  "Fully furnished room", "Air conditioning", "High-speed Wi-Fi", "CCTV surveillance", "Housekeeping", "Power backup", "Purified drinking water", "Food facility available", "Parking facility",
  // Client requirements: flat features and building facilities.
  "Washing machine in every flat", "Refrigerator in every flat", "Hall in every flat to sit and relax", "Glass-view balcony",
  "Lift", "Rooftop gym", "Designated working space", "Rooftop dining hall with scenic view and cafe-style seating",
  // From the client poster.
  "Spacious wardrobe", "Study / work desk with chair", "24x7 hot water", "Common lounge area", "Gaming zone", "Terrace lounge", "Cafeteria with grab-and-go counter",
];

/* Tentative rate card shared by the client (poster). Amounts are per person per month, except the single person row, which is per flat. */
export const rateCard = {
  rows: [
    { slug: "six-sharing", label: "6 sharing", withoutFood: 4500, withFood: 7000 },
    { slug: "four-sharing", label: "4 sharing", withoutFood: 6750, withFood: 9250 },
    { slug: "two-sharing", label: "2 sharing", withoutFood: 13500, withFood: 16000 },
  ],
  single: { slug: "single-person", label: "Single person", note: "per flat", withoutFood: 27500, withFood: 29500 },
  charges: [
    ["Maintenance", "Per person, per month", "₹250 / ₹350 / ₹500", "As per sharing"],
    ["Documents and police verification", "One time", "₹1,850", ""],
    ["AC charges", "Extra, on top of room rent", "As per meter reading", ""],
    ["Food charges", "Per person, per month", "₹2,500", ""],
  ],
  offer: "Limited offer: first 15 candidates only!",
};

const rateRows = [...rateCard.rows, rateCard.single];
const rateOf = (slug) => rateRows.find((r) => r.slug === slug);

/* Room types follow the client's rate card: 6, 4 and 2 sharing (per person) and Single person (whole flat).
   `legacy` is the older photo name (room-<legacy>.jpg) used until a photo with the new name is added. */
export const roomTypes = [
  { slug: "six-sharing", name: "6 Sharing", bedsLabel: "per flat", legacy: "four", perFlat: false,
    description: "The most affordable way to live at YUKINO. Share the flat, its hall, balcony, washing machine and fridge with other residents. Rent is per person." },
  { slug: "four-sharing", name: "4 Sharing", bedsLabel: "per flat", legacy: "triple", perFlat: false,
    description: "A balance of shared living and personal space, with the same flat facilities. Rent is per person." },
  { slug: "two-sharing", name: "2 Sharing", bedsLabel: "per flat", legacy: "double", perFlat: false,
    description: "Two residents share the flat. More privacy and space, with the hall, balcony and all flat facilities. Rent is per person." },
  { slug: "single-person", name: "Single Person", bedsLabel: "whole flat", legacy: "single", perFlat: true,
    description: "The whole flat for one person. Maximum privacy and independence. Rent is per flat." },
].map((r) => { const rate = rateOf(r.slug); return { ...r, rate, monthlyRent: rate.withoutFood, amenities: shared, images: [] }; });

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
  ["ac", "AC in every flat", "Air-conditioned rooms, with AC rooms starting from ₹4,499 a month. AC charges are extra, as per meter reading.", "flat"],
  ["layout", "1 hall and 2 bedrooms", "Every flat has one hall and two bedrooms.", "flat"],
  ["twobeds", "2 beds in every bedroom", "Each bedroom has only 2 beds.", "flat"],
  ["washer", "Washing machine in every flat", "Every flat has its own washing machine. There is no common laundry facility.", "flat"],
  ["fridge", "Refrigerator in every flat", "Keep your food and drinks fresh in your own flat.", "flat"],
  ["hall", "Hall in every flat", "A hall to sit and relax in, apart from your bedrooms.", "flat"],
  ["balcony", "Glass-view balcony", "Step out onto a balcony with a glass view.", "flat"],
  ["lift", "Lift", "A lift is available in the building.", "building"],
  ["gym", "Rooftop gym", "Work out on the rooftop without leaving the building.", "building"],
  ["work", "Designated working space", "Modern co-working spaces set aside for work and study.", "building"],
  ["lounge", "Common lounge area", "A shared lounge to relax and meet people.", "building"],
  ["terrace", "Terrace lounge", "A terrace lounge to unwind outdoors.", "building"],
  ["gaming", "Gaming zone", "A zone for games and downtime.", "building"],
  ["cafeteria", "Cafeteria with grab-and-go counter", "Pick up something quick without leaving the building.", "building"],
  ["experience", "YUKINO Experience Centre", "A place to see what living at YUKINO is like.", "building"],
  ["dining", "Rooftop dining hall", "Eat in a rooftop dining hall with a scenic view and cafe-style seating. Not a common dining hall with just tables and chairs.", "building"],
  ["food", "Meals and food facility", "Breakfast, lunch and dinner, freshly prepared.", "daily"],
  ["hotwater", "24x7 hot water", "Hot water available all day and night.", "daily"],
  ["wifi", "High-speed Wi-Fi", "For classes, work calls and evenings off.", "daily"],
  ["cctv", "CCTV surveillance", "24/7 CCTV surveillance on the property.", "daily"],
  ["clean", "Housekeeping", "Help keeping your living space clean.", "daily"],
  ["power", "Power backup", "Backup supply for when the grid goes out.", "daily"],
  ["parking", "Ample parking", "Plenty of parking available on the property.", "daily"],
  ["water", "Purified drinking water", "Treated water for everyday use.", "daily"],
  ["hairskin", "Treated water for hair and skin care", "Water from our water treatment plant, gentle on hair and skin.", "daily"],
];

export const amenityGroups = [
  ["flat", "Inside every flat", "Each flat has one hall and two bedrooms, with only 2 beds in each bedroom. It also has AC, its own washing machine, refrigerator and balcony."],
  ["building", "Around the building", "Shared spaces for staying fit, working, relaxing and eating well."],
  ["daily", "Everyday comforts", "The basics that keep daily life running smoothly."],
];

// Shown on the home page. The full list is on the Amenities page.
export const featuredAmenities = ["bed", "ac", "layout", "twobeds", "washer", "fridge", "hall", "balcony", "lift", "gym", "work", "dining"];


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
  "YUKINO is a premium PG and co-living accommodation in Hinjawadi, near Wipro Circle, designed for students and working professionals looking for comfortable, fully furnished rooms without the daily hassles of managing a home.",
  "YUKINO was started in 2026 with a simple idea: finding a comfortable place to live in Pune should feel easy.",
  "We wanted to create more than just a place to stay. YUKINO is designed as a modern living space where students and working professionals can enjoy furnished rooms, essential amenities, food, cleanliness and responsive support, all under one roof.",
  "From choosing the right sharing option to settling into your new room, our goal is to make everyday living simpler, more comfortable and more convenient.",
];

export const faqs = [
  ["What types of rooms are available at YUKINO?", "YUKINO offers 6 Sharing, 4 Sharing, 2 Sharing and Single Person (the whole flat). Rent is per person per month, except Single Person, which is per flat."],
  ["What is the starting rent at YUKINO?", "AC rooms start from ₹4,499 per month, plus AC charges as per meter reading. Actual pricing depends on the selected sharing option."],
  ["Where is YUKINO?", "Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune."],
  ["Is there hot water?", "Yes. YUKINO has 24x7 hot water."],
  ["Is there treated water?", "Yes. YUKINO has a water treatment plant that supplies treated water for hair and skin care."],
  ["Why does YUKINO treat its water?", "Water in the Hinjawadi area is known to have a high pH level and hardness, which can feel harsh on hair and skin. YUKINO's water treatment plant is there to make everyday water gentler for personal care."],
  ["Who can stay at YUKINO?", "YUKINO provides accommodation for male and female students and working professionals."],
  ["Are the rooms fully furnished?", "Yes. YUKINO provides fully furnished accommodation along with facilities such as AC, Wi-Fi, housekeeping, CCTV surveillance and power backup."],
  ["How is each flat laid out?", "Every flat has 1 hall and 2 bedrooms. Each bedroom has only 2 beds."],
  ["What is inside each flat?", "Every flat has 1 hall, 2 bedrooms with only 2 beds in each, its own washing machine, a refrigerator, a hall where you can sit and relax apart from the bedrooms, and a glass-view balcony."],
  ["Is there a common laundry facility?", "No. Every flat has its own washing machine, so there is no common laundry facility."],
  ["Is there a lift?", "Yes. A lift is available in the building."],
  ["What facilities does the building have?", "YUKINO has a rooftop gym, a rooftop dining hall with a scenic view and cafe-style seating, a designated working space, a common lounge area, a terrace lounge, a gaming zone, a cafeteria with a grab-and-go counter and the YUKINO Experience Centre. The dining hall is not a common hall with just tables and chairs."],
  ["Is food available at YUKINO?", "Yes. YUKINO provides freshly prepared breakfast, lunch and dinner."],
  ["Can I check bed availability before booking?", "Yes. Customers can select accommodation, sharing type and check-in date to check available beds."],
  ["What discounts are available for long-term stays?", "The 3-month plan offers 20% off, while the 6-month plan offers 30% off on accommodation rent, subject to applicable terms."],
  ["Is a security deposit required?", "Yes. Security deposit is collected separately from accommodation rent and is not included in promotional discounts."],
  ["Can I contact YUKINO directly before booking?", "Yes. Call 98230 55115 or 99230 55115, email yukinosupport88@gmail.com, or use WhatsApp for availability, pricing and booking."],
];

export const water = ["Advanced water treatment plant", "Purified water supply", "Water quality management", "Regular water quality testing", "Hygienic water for daily use", "Treated for Hinjawadi's high-pH water", "Treated water for hair and skin care", "24x7 hot water"];

export const nearby = [
  ["work", "Closer to work", "Live just minutes away from major IT parks and business hubs in Hinjawadi."],
  ["lively", "A lively neighbourhood", "Surrounded by cafes, restaurants, shopping avenues and hangout spots for your after-work time."],
  ["metro", "Well-connected", "Smooth access to the Pune Metro, main highways and key city locations across Pune."],
  ["essentials", "Everyday essentials within reach", "Top hospitals, medical stores, groceries, banks and all daily needs close by."],
];

export const galleryCategories = ["Rooms", "Interiors", "Common Areas", "Dining", "Facilities", "Water Treatment", "Property"];


// From the client poster.
export const advantage = {
  title: "A home that supports your goals and a better you.",
  intro: "At YUKINO, living is more than accommodation. It is a supportive space that encourages personal growth, smart money choices and a healthier, balanced lifestyle.",
  strap: "Engaging programs and trusted guidance to help you upskill, stay financially confident and live well.",
  items: [
    ["career", "Career and skill development", "Upgrade your abilities with expert sessions, industry insights and networking opportunities."],
    ["money", "Money management guidance", "Get practical tips on budgeting, saving and financial planning for a more secure future."],
    ["wellbeing", "Well-being and life balance", "Take part in wellness activities that boost your physical health, mental focus and overall happiness."],
  ],
};

export const belong = [["stay", "Stay comfortably"], ["connect", "Connect meaningfully"], ["grow", "Grow professionally"]];

export const foodCommitments = [
  ["chef", "Freshly prepared meals"], ["meals", "Breakfast, lunch and dinner"], ["hygiene", "Hygienic food preparation"], ["dining", "Clean dining area"],
  ["menu", "Balanced and rotating menu"], ["quality", "Quality ingredients"], ["feedback", "Regular food quality feedback"],
];

export const roomFeatures = [["ac", "Air conditioning (AC)"], ["wardrobe", "Spacious wardrobe"], ["desk", "Study / work desk with chair"], ["fridge", "Fridge"]];
export const roomPromises = ["Well-designed interiors", "Multiple sharing options", "Ideal for students and professionals", "Safe, comfortable and convenient"];

export const hairSkin = [
  ["Helps reduce water hardness"], ["Gentle on hair and skin"], ["Supports everyday personal care"],
];

// Client-reported local water concern. No pH numbers or lab claims until a test report is supplied.
export const phNote = {
  title: "Hinjawadi water has a high pH level",
  text: "Water in the Hinjawadi area is known to run high on pH, which can leave hair dry and skin tight. YUKINO treats its water at the plant so your daily bath and wash feel gentler.",
  steps: [["Local water", "High pH and hardness in the area"], ["YUKINO plant", "Treated on site"], ["Your routine", "Gentler on hair and skin, 24x7 hot water"]],
  short: "Hinjawadi water tends to have a high pH level. Our plant treats it for gentler hair and skin care.",
};

// 360° virtual tour. Photos go in public/images/360/ (equirectangular, 2:1, .jpg). Edit rooms count / hotspot yaw here.
export const tourPlans = [
  { slug: "six-sharing", label: "6 Sharing", rooms: 2, shown: "3 rooms", note: "Hall (2 beds) + 2 bedrooms" },
  { slug: "four-sharing", label: "4 Sharing", rooms: 2, shown: "2 rooms", note: "Hall + 2 bedrooms (2 beds each)" },
  { slug: "two-sharing", label: "2 Sharing", rooms: 1, shown: "1 room", note: "Hall + 1 bedroom (2 beds)" },
  { slug: "single-person", label: "Single Person", rooms: 2, shown: "Whole flat", note: "Hall + 2 bedrooms, one person" },
];
export const tourInfo = {
  living: { title: "Living room", groups: [["In every flat", ["1 hall to sit and relax", "Fridge", "Washing machine in each flat", "Glass-view balcony"]]] },
  room: { title: "Bedroom", groups: [["Each bedroom", ["Only 2 beds per bedroom", "Spacious wardrobe", "Study / work desk with chair", "Fridge"]], ["AC", ["AC rooms from ₹4,499 a month", "+ AC charges as per meter reading"]]] },
};
export const tourAmenities = shared;
// Outside View labels (photo: public/images/360/outside.jpg). Add real distances as km: 3 once the client confirms them; leave null to show the name only.
export const tourOutside = [
  { name: "Wipro Circle", km: null },
  { name: "Hinjawadi IT parks", km: null },
  { name: "Cafes and restaurants", km: null },
  { name: "Shopping avenues", km: null },
  { name: "Pune Metro", km: null },
  { name: "Hospitals and medical stores", km: null },
];
// true while the tour uses normal (flat) photos; set to false when real 360° (2:1 equirectangular) photos are added.
export const tourFlatPhotos = true;