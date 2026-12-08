import { useState } from "react";
import { Link, useParams } from "react-router-dom";
import { BedDouble, Sofa } from "lucide-react";
import { moreIcons } from "../components/ui/amenityIcons.js";
import { STARTING_RENT, roomFeatures, roomPromises } from "../data/content.js";
import { formatINR } from "../utils/pricing.js";
import { PageHeader, Photo, CTASection } from "../components/ui/index.jsx";
import { Rent, RoomGrid, availabilityText } from "../components/rooms/RoomCard.jsx";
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

export function Rooms() {
  usePageMeta("Comfortable PG Rooms in Hinjawadi, Pune", `AC PG rooms in Hinjawadi, Pune near Wipro Circle. AC rooms from ${formatINR(STARTING_RENT)}/month.`);
  const catalog = useCatalog();
  return <><PageHeader title="Comfortable PG rooms in Hinjawadi, Pune">AC rooms from {formatINR(STARTING_RENT)} a month. Fully furnished, for male and female residents.</PageHeader><div className="wrap section"><RoomGrid catalog={catalog} /><FlatLayout /><RoomFeatures /></div><CTASection /></>;
}

function RoomGallery({ room }) {
  const [active, setActive] = useState(0);
  const names = [`room-${room.slug}`, `room-${room.slug}-2`, `room-${room.slug}-3`];
  const labels = [`${room.name} bedroom`, `${room.name} storage`, `${room.name} bathroom`];
  return (
    <div>
      <div className="overflow-hidden rounded-2xl"><Photo src={room.images[active]} name={names[active]} label={labels[active] ?? room.name} eager className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2]" /></div>
      <div className="mt-3 grid grid-cols-3 gap-3">{labels.map((l, i) => <button key={l} onClick={() => setActive(i)} aria-pressed={i === active} aria-label={`Show ${l}`} className={`overflow-hidden rounded-lg border-2 ${i === active ? "border-orange" : "border-transparent"}`}><Photo compact src={room.images[i]} name={names[i]} label={l} className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2]" /></button>)}</div>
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
  const facts = [["Sharing", "Option available in every flat"], ["Available beds", availabilityText(room)], ["Accommodation", "Male and female (separate allocation)"], ["Check-in", "Choose your date when booking"]];
  return (
    <>
      <div className="wrap section grid gap-10 lg:grid-cols-2">
        <RoomGallery key={slug} room={room} />
        <div>
          <h1 className="text-4xl md:text-5xl">{room.name}</h1>
          <p className="mt-4 leading-relaxed">{room.description}</p>
          <div className="mt-6"><Rent room={room} /></div>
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