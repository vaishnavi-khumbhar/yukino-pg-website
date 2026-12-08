import { Link } from "react-router-dom";
import { Photo } from "../ui/index.jsx";
import { formatINR, } from "../../utils/pricing.js";
import { STARTING_RENT, rateCard } from "../../data/content.js";
import { isDemo } from "../../config/site.js";

/* Own tentative rate for this room type (from the client's rate card). */
export function RoomRate({ room }) {
  if (!room.rate) return null;
  const unit = room.perFlat ? "per flat, per month" : "per person, per month";
  return (
    <div className="mt-4 rounded-xl bg-mist p-3">
      <p className="text-xs font-semibold opacity-80">Tentative rate, {unit}</p>
      <dl className="mt-2 grid grid-cols-2 gap-2 text-center">
        <div className="rounded-lg bg-white p-2"><dt className="text-[11px] opacity-70">Without food</dt><dd className="font-serif text-xl">{formatINR(room.rate.withoutFood)}</dd></div>
        <div className="rounded-lg bg-orange/15 p-2"><dt className="text-[11px] opacity-70">With food</dt><dd className="font-serif text-xl">{formatINR(room.rate.withFood)}</dd></div>
      </dl>
    </div>
  );
}

export function Rent({ room }) {
  if (room.rate) return null;
  return room.monthlyRent
    ? <p><span className="font-serif text-2xl">{formatINR(room.monthlyRent)}</span> <span className="text-sm">/ month</span></p>
    : <p className="text-sm font-medium">AC rooms from <span className="font-serif text-2xl text-orange">{formatINR(STARTING_RENT)}</span> / month<span className="block font-normal opacity-70">Final price depends on the sharing option</span></p>;
}

/* Tentative rate card, shown on every room because rent depends on how many share the flat. */
export function RateSummary({ full = false }) {
  const { rows, single, charges } = rateCard;
  const all = [...rows, { ...single, label: `${single.label} (${single.note})` }];
  return (
    <div className="mt-4 rounded-xl bg-mist p-3 text-xs">
      <p className="font-semibold">Tentative rates, per person per month</p>
      <table className="mt-2 w-full text-left">
        <thead><tr className="opacity-70"><th scope="col" className="pb-1 font-medium">Sharing</th><th scope="col" className="whitespace-nowrap pb-1 pr-3 font-medium">No food</th><th scope="col" className="whitespace-nowrap pb-1 font-medium">With food</th></tr></thead>
        <tbody>{all.map((r) => <tr key={r.label} className="border-t border-navy/10"><th scope="row" className="py-1.5 pr-1 font-medium">{r.label}</th><td className="whitespace-nowrap py-1.5 pr-3 font-semibold">{formatINR(r.withoutFood)}</td><td className="whitespace-nowrap py-1.5 font-semibold">{formatINR(r.withFood)}</td></tr>)}</tbody>
      </table>
      <ul className={`mt-2 space-y-0.5 opacity-80 ${full ? "text-sm" : ""}`}>
        {charges.map(([title, when, amount]) => <li key={title}>{title}: <strong>{amount}</strong>{when && ` (${when.toLowerCase()})`}</li>)}
      </ul>
    </div>
  );
}

export function availabilityText(room) {
  if (isDemo || room.availableBeds == null) return "Check by date";
  return room.availableBeds > 0 ? `${room.availableBeds} beds free today` : "Full today";
}

export default function RoomCard({ room }) {
  return (
    <article className="card lift group flex h-full flex-col overflow-hidden">
      <div className="overflow-hidden"><Photo src={room.images[0]} name={[`room-${room.slug}`, room.legacy && `room-${room.legacy}`].filter(Boolean)} label={`${room.name} room`} className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2] transition duration-500 group-hover:scale-[1.28]" /></div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl">{room.name}{room.bedsLabel && <span className="ml-2 align-middle rounded-full bg-orange/15 px-2.5 py-0.5 font-sans text-xs font-medium">{room.bedsLabel}</span>}</h3>
        <p className="mt-1 text-sm opacity-70">{room.rate ? (room.perFlat ? "Whole flat for one person." : "Per flat sharing.") : "Sharing option available in every flat."} Availability: {availabilityText(room).toLowerCase()}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed">{room.description}</p>
        <p className="mt-3 text-xs opacity-70">{room.amenities.slice(0, 4).join(", ")} and more</p>
        <RoomRate room={room} />
        <div className="mt-auto pt-5"><Rent room={room} />
          <div className="mt-4 grid gap-2">
            <Link to={`/rooms/${room.slug}`} className="btn btn-navy">View details</Link>
            <Link to={`/booking?sharing=${room.slug}`} className="btn btn-line">Check availability</Link>
          </div>
        </div>
      </div>
    </article>
  );
}

export function RoomGrid({ catalog }) {
  if (catalog.error) return <p role="alert" className="mt-8">Rooms could not load: {catalog.error}. Refresh to try again.</p>;
  return (
    <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {catalog.data ? catalog.data.roomTypes.map((r, i) => <div key={r.slug} data-reveal="up" style={{ "--d": `${i * 130}ms` }}><RoomCard room={r} /></div>)
        : [1, 2, 3, 4].map((i) => <div key={i} className="h-96 animate-pulse rounded-2xl bg-mist" />)}
    </div>
  );
}