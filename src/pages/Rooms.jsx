import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BedDouble, Sofa } from "lucide-react";
import { moreIcons } from "../components/ui/amenityIcons.js";
import { AC_NOTE, STARTING_RENT, roomFeatures, roomPromises } from "../data/content.js";
import { formatINR } from "../utils/pricing.js";
import { PageHeader, Photo, CTASection } from "../components/ui/index.jsx";
import { Rent, RateSummary, availabilityText } from "../components/rooms/RoomCard.jsx";
import { RateCard } from "../components/offers/index.jsx";
import VirtualTour from "../components/rooms/VirtualTour.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";

const layout = [[Sofa, "1 hall", "To sit and relax, apart from the bedrooms."], [BedDouble, "2 bedrooms", "Every flat has two bedrooms."], [BedDouble, "2 beds in each bedroom", "Each bedroom has only 2 beds."]];

function RoomFeatures() {
  return (
    <section className="mt-12" aria-labelledby="room-features">
      <div data-reveal="up" className="max-w-2xl"><h2 id="room-features" className="text-3xl md:text-4xl">Room features</h2><span aria-hidden="true" className="rule mt-3 block" /></div>
      <ul className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {roomFeatures.map(([key, text], i) => { const Icon = moreIcons[key]; return <li key={key} data-reveal="up" style={{ "--d": `${i * 90}ms` }} className="card lift flex items-center gap-3 p-4"><span className="icon-box shrink-0"><Icon aria-hidden="true" /></span><span className="text-sm font-medium">{text}</span></li>; })}
      </ul>
      <ul className="mt-5 flex flex-wrap gap-3">{roomPromises.map((p) => <li key={p} data-reveal="zoom" className="chip !bg-mist !text-navy">{p}</li>)}</ul>
    </section>
  );
}

function FlatLayout() {
  return (
    <section className="mt-16 rounded-3xl bg-navy p-6 text-white md:p-10" aria-labelledby="flat-layout">
      <div data-reveal="up" className="max-w-2xl"><h2 id="flat-layout" className="text-3xl md:text-4xl">How every flat is laid out</h2><span aria-hidden="true" className="rule mt-3 block" /></div>
      <ul className="mt-8 grid gap-4 md:grid-cols-3">
        {layout.map(([Icon, title, text], i) => (
          <li key={title} data-reveal="up" style={{ "--d": `${i * 120}ms` }} className="lift flex items-start gap-4 rounded-2xl border border-white/15 bg-white/5 p-5">
            <span className="stat-icon shrink-0 !size-12"><Icon size={22} aria-hidden="true" /></span>
            <div><h3 className="text-xl">{title}</h3><p className="mt-1 text-sm text-white/80">{text}</p></div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function AcBanner() {
  return (
    <Link to="/booking" data-reveal="up" className="offer-badge mb-10 flex flex-wrap items-center justify-between gap-x-6 gap-y-2 rounded-2xl bg-navy px-6 py-5 text-white">
      <span className="flex flex-wrap items-baseline gap-x-3"><span className="text-base sm:text-lg">AC rooms from</span><span className="font-serif text-4xl text-orange sm:text-5xl">{formatINR(STARTING_RENT)}</span><span className="text-base sm:text-lg">/ month</span></span>
      <span className="text-sm text-white/85 sm:text-base">{AC_NOTE}</span>
    </Link>
  );
}

export function Rooms() {
  usePageMeta("Comfortable PG Rooms in Hinjawadi, Pune", `AC PG rooms in Hinjawadi, Pune near Wipro Circle. AC rooms from ${formatINR(STARTING_RENT)}/month, plus AC charges as per meter reading.`);
  return <><PageHeader title="Comfortable PG rooms in Hinjawadi, Pune">AC rooms from {formatINR(STARTING_RENT)} a month, {AC_NOTE}. Fully furnished, for male and female residents.</PageHeader><div className="wrap section"><AcBanner /><RateCard showRooms hideHeading /><FlatLayout /><VirtualTour /><RoomFeatures /></div><CTASection /></>;
}

function RoomGallery({ room }) {
  const [active, setActive] = useState(0);
  const names = ["", "-2", "-3"].map((x) => [`room-${room.slug}${x}`, room.legacy && `room-${room.legacy}${x}`].filter(Boolean));
  const labels = [`${room.name} bedroom`, `${room.name} storage`, `${room.name} bathroom`];
  const [missing, setMissing] = useState({});
  const markMissing = (i) => setMissing((m) => (m[i] ? m : { ...m, [i]: true }));
  const visible = labels.map((_, i) => i).filter((i) => !missing[i]);
  const current = missing[active] ? (visible[0] ?? 0) : active;
  return (
    <div>
      <div className="overflow-hidden rounded-2xl"><Photo src={room.images[current]} name={names[current]} label={labels[current] ?? room.name} eager className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2]" /></div>
      {visible.length > 1 && <div className="mt-3 grid grid-cols-3 gap-3">{visible.map((i) => <button key={labels[i]} onClick={() => setActive(i)} aria-pressed={i === current} aria-label={`Show ${labels[i]}`} className={`overflow-hidden rounded-lg border-2 ${i === current ? "border-orange" : "border-transparent"}`}><Photo compact hideIfMissing onMissing={() => markMissing(i)} src={room.images[i]} name={names[i]} label={labels[i]} className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2]" /></button>)}</div>}
    </div>
  );
}

export function RoomDetails() {
  const { slug } = useParams();
  const { data, error } = useCatalog();
  const room = data?.roomTypes.find((r) => r.slug === slug);
  usePageMeta(room ? `${room.name} PG in Hinjawadi` : "Room details", room?.description);
  if (error) return <p role="alert" className="wrap section">Room could not load: {error}</p>;
  if (!data) return <div className="wrap section"><div className="h-96 animate-pulse rounded-2xl bg-mist" /></div>;
  if (!room) return <div className="wrap section"><h1 className="text-4xl">Room type not found</h1><Link to="/rooms" className="btn btn-navy mt-5">See all rooms</Link></div>;
  const facts = [["Rent basis", room.rate ? (room.perFlat ? "Per flat, per month" : "Per person, per month") : "Option available in every flat"], ["Available beds", availabilityText(room)], ["Accommodation", "Male and female (separate allocation)"], ["Check-in", "Choose your date when booking"]];
  return (
    <>
      <div className="wrap section grid gap-10 lg:grid-cols-2">
        <RoomGallery key={slug} room={room} />
        <div>
          <h1 className="text-4xl md:text-5xl">{room.name}</h1>
          <p className="mt-4 leading-relaxed">{room.description}</p>
          <div className="mt-6"><Rent room={room} /><RateSummary full /></div>
          <dl className="mt-6">{facts.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-navy/10 py-3 text-sm"><dt>{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}</dl>
          <div className="mt-6 flex flex-wrap gap-3"><Link className="btn btn-primary" to={`/booking?sharing=${room.slug}`}>Book now</Link><Link className="btn btn-line" to={`/contact?sharing=${room.slug}`}>Enquire</Link></div>
          <h2 className="mt-10 text-2xl">What's included</h2>
          <ul className="mt-3 grid list-disc gap-1 pl-5 text-sm sm:grid-cols-2">{room.amenities.map((a) => <li key={a}>{a}</li>)}</ul>
        </div>
      </div>
      <CTASection />
    </>
  );
}