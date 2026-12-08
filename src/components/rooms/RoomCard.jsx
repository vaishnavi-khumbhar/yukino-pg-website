import { Link } from "react-router-dom";
import { Photo } from "../ui/index.jsx";
import { formatINR, } from "../../utils/pricing.js";
import { STARTING_RENT } from "../../data/content.js";
import { isDemo } from "../../config/site.js";

export function Rent({ room }) {
  return room.monthlyRent
    ? <p><span className="font-serif text-2xl">{formatINR(room.monthlyRent)}</span> <span className="text-sm">/ month</span></p>
    : <p className="text-sm font-medium">AC rooms from <span className="font-serif text-2xl text-orange">{formatINR(STARTING_RENT)}</span> / month<span className="block font-normal opacity-70">Final price depends on the sharing option</span></p>;
}

export function availabilityText(room) {
  if (isDemo || room.availableBeds == null) return "Check by date";
  return room.availableBeds > 0 ? `${room.availableBeds} beds free today` : "Full today";
}

export default function RoomCard({ room }) {
  return (
    <article className="card lift group flex h-full flex-col overflow-hidden">
      <div className="overflow-hidden"><Photo src={room.images[0]} name={`room-${room.slug}`} label={`${room.name} room`} className="aspect-[4/3] w-full" imgClass="origin-top scale-[1.2] transition duration-500 group-hover:scale-[1.28]" /></div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="text-2xl">{room.name}{room.bedsLabel && <span className="ml-2 align-middle rounded-full bg-orange/15 px-2.5 py-0.5 font-sans text-xs font-medium">{room.bedsLabel}</span>}</h3>
        <p className="mt-1 text-sm opacity-70">Sharing option available in every flat. Availability: {availabilityText(room).toLowerCase()}</p>
        <p className="mt-3 line-clamp-3 text-sm leading-relaxed">{room.description}</p>
        <p className="mt-3 text-xs opacity-70">{room.amenities.slice(0, 4).join(", ")} and more</p>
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