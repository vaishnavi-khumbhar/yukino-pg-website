// Content supplied in the brief. Used as demo data until Supabase is connected.
// Unknown values are null on purpose. Do not fill them with guesses.
// Client's main advertising point: AC rooms from this monthly price. Change it here and it updates everywhere.
export const STARTING_RENT = 4499;

const shared = [
  "Fully furnished room", "Air conditioning", "High-speed Wi-Fi", "CCTV surveillance", "Housekeeping", "Power backup", "Purified drinking water", "Food facility available", "Parking facility",
  // Client requirements: flat features and building facilities.
  "Washing machine in every flat", "Refrigerator in every flat", "Hall in every flat to sit and relax", "Glass-view balcony",
  "Lift", "Rooftop gym", "Designated working space", "Rooftop dining hall with scenic view and cafe-style seating",
  // From the client poster.
  "Spacious wardrobe", "Study / work desk with chair", "24x7 hot water", "Common lounge area", "Gaming zone", "Terrace lounge", "Cafeteria with grab-and-go counter",
];

export const roomTypes = [
  { slug: "single", name: "Single Sharing", bedsLabel: "1 bed", occupancy: 1, monthlyRent: null,
    description: "Enjoy greater privacy and personal space with our single-sharing accommodation in Hinjawadi. Ideal for students and working professionals who prefer a peaceful and independent living experience." },
  { slug: "double", name: "Double Sharing", bedsLabel: "2 beds", occupancy: 2, monthlyRent: null,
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
  ["ac", "AC in every flat", "Air-conditioned rooms, with AC rooms starting from ₹4,499 a month.", "flat"],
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
  ["What types of rooms are available at YUKINO?", "YUKINO offers Single Sharing, Double Sharing, Triple Sharing and Four Sharing."],
  ["What is the starting rent at YUKINO?", "AC rooms start from ₹4,499 per month. Actual pricing depends on the selected sharing option."],
  ["Where is YUKINO?", "Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune."],
  ["Is there hot water?", "Yes. YUKINO has 24x7 hot water."],
  ["Is there treated water?", "Yes. YUKINO has a water treatment plant that supplies treated water for hair and skin care."],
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

export const water = ["Advanced water treatment plant", "Purified water supply", "Water quality management", "Regular water quality testing", "Hygienic water for daily use", "Treated water for hair and skin care", "24x7 hot water"];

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

/* Tentative rate card shared by the client (poster). Amounts are per person per month, except the single person row, which is per flat. */
export const rateCard = {
  rows: [
    { label: "6 sharing", withoutFood: 4500, withFood: 7000 },
    { label: "4 sharing", withoutFood: 6750, withFood: 9250 },
    { label: "2 sharing", withoutFood: 13500, withFood: 16000 },
  ],
  single: { label: "Single person", note: "per flat", withoutFood: 27500, withFood: 29500 },
  charges: [
    ["Maintenance", "Per person, per month", "₹250 / ₹350 / ₹500", "As per sharing"],
    ["Documents and police verification", "One time", "₹1,850", ""],
    ["AC (optional)", "", "As per meter reading", ""],
    ["Food charges", "Per person, per month", "₹2,500", ""],
  ],
  offer: "Limited offer: first 15 candidates only!",
};