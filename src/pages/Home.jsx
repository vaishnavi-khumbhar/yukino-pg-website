import { Link } from "react-router-dom";
import { HeroSection, Marquee, PropertyStats } from "../components/home/Hero.jsx";
import { CTASection, FAQAccordion, Photo, SectionHeading } from "../components/ui/index.jsx";
import BookingSearch from "../components/booking/BookingSearch.jsx";
import { RateCard } from "../components/offers/index.jsx";
import { OfferCard, OfferTerms } from "../components/offers/index.jsx";
import PhNote from "../components/water/PhNote.jsx";
import { Advantage, AmenityGrid, GalleryGrid, MealList, WaterPoints, NearbyList } from "../components/home/Blocks.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { STARTING_RENT, about, amenities, faqs, featuredAmenities, values } from "../data/content.js";
import { formatINR } from "../utils/pricing.js";

const why = [`AC rooms from ${formatINR(STARTING_RENT)} a month`, "36 fully furnished flats", "144 beds", "Male and female accommodation", "Freshly prepared meals", "High-speed Wi-Fi", "Housekeeping", "24/7 CCTV surveillance", "Power backup", "Parking", "Owned property"];
const More = ({ to, children }) => <Link to={to} className="btn btn-line mt-8">{children}</Link>;

export default function Home() {
  usePageMeta("Premium PG and Co-Living in Hinjawadi, Pune", `AC rooms from ${formatINR(STARTING_RENT)}/month. Fully furnished PG and co-living near Wipro Circle, Hinjawadi for students and working professionals.`);
  const catalog = useCatalog();
  return (
    <>
      <HeroSection />

      <div className="wrap relative z-10 -mt-12" data-reveal="up"><BookingSearch /></div>

      <Marquee />

      <PropertyStats />

      <section className="section"><div className="wrap">
        <SectionHeading title="A wonderful place for you">Whether you love your own space or enjoy good company, there's a sharing option for you.</SectionHeading>
        <RateCard showRooms hideHeading />
      </div></section>

      <section className="section bg-mist"><div className="wrap">
        <SectionHeading title="Everything you need. All in one place." />
        <AmenityGrid items={amenities.filter((a) => featuredAmenities.includes(a[0]))} />
        <More to="/amenities">See all amenities</More>
      </div></section>

      <section className="section"><div className="wrap grid gap-10 lg:grid-cols-2">
        <div><SectionHeading title="Delicious food, just like ghar ka khana.">Freshly prepared breakfast, lunch and dinner. Hygienic food and daily nutrition, because your comfort and well-being matter to us.</SectionHeading><MealList /><More to="/food">See food and dining</More></div>
        <div className="grid grid-cols-2 gap-4"><div data-reveal="left"><Photo name="food" label="meals" className="aspect-[4/5] rounded-2xl shadow-xl" /></div><div data-reveal="right"><Photo name="dining" label="dining area" className="aspect-[4/5] rounded-2xl shadow-xl" /></div></div>
      </div></section>

      <section className="section bg-navy text-white"><div className="wrap">
        <SectionHeading title="Stay longer. Save more.">Two long-stay plans, with the discount taken off your accommodation rent.</SectionHeading>
        {catalog.data && <div className="mt-10 grid gap-5 md:grid-cols-2">{catalog.data.offers.filter((o) => o.active).map((o) => <OfferCard key={o.id} offer={o} />)}</div>}
        <OfferTerms />
        <Link to="/offers" className="btn btn-primary mt-8">View stay plans</Link>
      </div></section>

      <section className="section"><div className="wrap grid gap-10 lg:grid-cols-2">
        <div><SectionHeading title="Why choose YUKINO?" />
          <ul className="mt-8 grid gap-x-6 sm:grid-cols-2">{why.map((w, i) => <li key={w} data-reveal="left" style={{ "--d": `${(i % 6) * 70}ms` }} className="tick border-b border-navy/10 py-3 text-sm">{w}</li>)}</ul></div>
        <Photo name="building" label="the YUKINO building" className="min-h-96 rounded-2xl" />
      </div></section>

      <section className="section bg-mist"><div className="wrap"><SectionHeading title="Take a look around" /><GalleryGrid limit={7} /><More to="/gallery">Open the gallery</More></div></section>

      <section className="section bg-navy text-white"><div className="wrap"><Advantage dark /></div></section>

      <section className="section"><div className="wrap grid gap-10 lg:grid-cols-2">
        <div><SectionHeading title="Connected to everything that matters.">Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune.</SectionHeading><More to="/location">View location</More></div>
        <NearbyList />
      </div></section>

      <section className="section bg-mist"><div className="wrap">
        <SectionHeading title="More than a place to stay.">{about[0]}</SectionHeading>
        <p className="mt-4 max-w-2xl leading-relaxed">{about[1]}</p>
        <More to="/about">About YUKINO</More>
        <dl className="mt-14 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <div key={t} data-reveal="up" className="card lift border-t-4 !border-t-orange p-5"><dt className="font-serif text-xl">{t}</dt><dd className="mt-2 text-sm leading-relaxed">{d}</dd></div>)}</dl>
      </div></section>

      <section className="section bg-navy text-white"><div className="wrap grid gap-10 lg:grid-cols-2">
        <div><SectionHeading title="Care begins with clean water">Better water. Better living.</SectionHeading><WaterPoints /><PhNote compact dark /><Link to="/water-treatment" className="btn btn-primary mt-8">Advanced water treatment at YUKINO</Link></div>
        <Photo name="water-plant" label="water treatment plant" className="min-h-80 rounded-2xl border border-white/20" />
      </div></section>

      <section className="section"><div className="wrap max-w-3xl"><SectionHeading title="Questions, answered" /><div className="mt-8"><FAQAccordion items={faqs} /></div></div></section>
      <CTASection />
    </>
  );
}