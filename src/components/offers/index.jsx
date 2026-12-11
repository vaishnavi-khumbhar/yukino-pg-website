import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Link } from "react-router-dom";
import { BedDouble, Layers, ShieldCheck, Users, X, Move3d } from "lucide-react";
import { Photo } from "../ui/index.jsx";
import VirtualTour from "../rooms/VirtualTour.jsx";
import { BASE } from "../../config/site.js";
import { findOffer, foodOptions, formatINR, quote, rentFor, rentUnit } from "../../utils/pricing.js";
import { STARTING_RENT, offerTerms, rateCard, roomPromises } from "../../data/content.js";

export function Breakdown({ q, rentLabel = "Monthly rent" }) {
  const rows = [[rentLabel, formatINR(q.monthlyRent)], ["Duration", `${q.months} month${q.months > 1 ? "s" : ""}`], ["Regular accommodation amount", formatINR(q.regular)],
    ["Applicable discount", `${q.discountPercent}%`], ["Discount amount", `− ${formatINR(q.discount)}`], ["Accommodation payable", formatINR(q.accommodation)],
    ["Security deposit", q.depositPending ? "To be confirmed" : formatINR(q.deposit)], ...q.charges.map((c) => [c.label, formatINR(c.amount)])];
  return (
    <dl className="text-sm">
      {rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-current/15 py-2"><dt>{k}</dt><dd className="text-right font-medium">{v}</dd></div>)}
      <div className="flex justify-between gap-4 pt-3 text-base font-semibold"><dt>{q.depositPending ? "Total before deposit" : "Total payable"}</dt><dd>{formatINR(q.total)}</dd></div>
    </dl>
  );
}

export function OfferCard({ offer, rent = STARTING_RENT }) {
  const q = quote({ monthlyRent: rent, months: offer.months, offer });
  return (
    <article data-reveal="up" className="shine lift relative overflow-hidden rounded-2xl border-b-4 border-orange bg-white p-6 text-ink md:p-8">
      <h3 className="text-2xl">{offer.name}</h3>
      <p className="mt-3 font-serif text-6xl">{offer.discountPercent}% <span className="text-xl">off rent</span></p>
      <p className="mt-3 text-sm">Stay at least {offer.months} months. Pay {offer.months} months in advance.</p>
      <p className="mt-5 text-sm opacity-70">Example at {formatINR(rent)} a month</p>
      <p className="mt-1"><s className="opacity-60">{formatINR(q.regular)}</s> <strong className="text-2xl">{formatINR(q.accommodation)}</strong></p>
      <p className="mt-1 inline-block rounded bg-orange px-2 py-1 text-sm font-semibold text-navy">You save {formatINR(q.discount)}</p>
    </article>
  );
}

export function OfferTerms() {
  return <ul className="mt-6 list-disc space-y-1 pl-5 text-sm opacity-80">{offerTerms.map((t) => <li key={t}>{t}</li>)}</ul>;
}

export function PricingCalculator({ catalog }) {
  const [slug, setSlug] = useState("six-sharing");
  const [months, setMonths] = useState(3);
  const [food, setFood] = useState("without");
  const room = catalog.roomTypes.find((r) => r.slug === slug) ?? catalog.roomTypes[0];
  const rent = rentFor(room, food) ?? STARTING_RENT;
  const q = quote({ monthlyRent: rent, months, offer: findOffer(catalog.offers, months, room.slug), deposit: catalog.deposit, charges: catalog.charges });
  return (
    <div className="card grid gap-8 p-6 text-ink md:grid-cols-2 md:p-8">
      <div>
        <h3 className="text-2xl">Estimate your stay</h3>
        <label className="label mt-5">Sharing type
          <select className="field" value={room.slug} onChange={(e) => setSlug(e.target.value)}>{catalog.roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select>
        </label>
        <label className="label mt-4">Food
          <select className="field" value={food} onChange={(e) => setFood(e.target.value)}>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select>
        </label>
        <label className="label mt-4">Duration
          <select className="field" value={months} onChange={(e) => setMonths(Number(e.target.value))}>
            <option value={1}>Monthly</option><option value={3}>3-month plan</option><option value={6}>6-month plan</option>
          </select>
        </label>
        {rentFor(room, food) == null && <p className="mt-4 text-sm">The price for {room.name} is not published yet, so this uses the {formatINR(rent)} starting rent. Your actual rent may be higher.</p>}
        <Link to={`/booking?sharing=${room.slug}&months=${months}&food=${food}`} className="btn btn-primary mt-5">Check availability</Link>
      </div>
      <Breakdown q={q} rentLabel={`Monthly rent (${room.rate ? `${rentUnit(room)}, ` : ""}${food === "with" ? "with food" : "without food"})`} />
    </div>
  );
}

/* One tile per row of the rate table, in the same order. The floor plan (plan-*.jpg) is used first, then room photos as a fallback. */
const roomTiles = [
  [["plan-six-sharing", "room-six-sharing", "room-four"], "6 Sharing", "Per flat", "six-sharing"],
  [["plan-four-sharing", "room-four-sharing", "room-triple"], "4 Sharing", "Per flat", "four-sharing"],
  [["plan-two-sharing", "room-two-sharing", "room-double"], "2 Sharing", "Per flat", "two-sharing"],
];

/* Finds public/images/<name>.<ext> for the first name that exists. */
const IMG_EXT = ["jpg", "jpeg", "png", "webp", "jfif", "avif"];
function useRoomImage(names) {
  const [url, setUrl] = useState(null);
  useEffect(() => {
    let dead = false;
    const probe = (u) => new Promise((ok) => { const i = new Image(); i.onload = () => ok(true); i.onerror = () => ok(false); i.src = u; });
    (async () => {
      for (const n of names) for (const e of IMG_EXT) { const u = `${BASE}images/${n}.${e}`; if (await probe(u)) { if (!dead) setUrl(u); return; } }
    })();
    return () => { dead = true; };
  }, [names.join("|")]); // eslint-disable-line react-hooks/exhaustive-deps
  return url;
}

/* Click a room tile: the full picture opens in a pop-up. From there the 360° walk can be opened. */
function ImagePopup({ tile, onClose, onTour }) {
  const url = useRoomImage(tile.names);
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[90] grid place-items-center bg-black/80 p-3" role="dialog" aria-modal="true" aria-label={`${tile.title} layout`} onClick={onClose}>
      <div className="relative max-h-full w-full max-w-5xl overflow-auto rounded-2xl bg-white p-3 shadow-2xl" onClick={(e) => e.stopPropagation()}>
        <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
          <h3 className="font-serif text-xl text-navy">{tile.title} <span className="text-sm font-sans opacity-70">· {tile.note}</span></h3>
          <div className="flex gap-2">
            <button onClick={onTour} className="inline-flex items-center gap-2 rounded-lg bg-orange px-4 py-2 text-sm font-bold text-navy"><Move3d className="h-4 w-4" aria-hidden="true" />View 360° walk</button>
            <button onClick={onClose} aria-label="Close" className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white"><X className="h-4 w-4" aria-hidden="true" />Close</button>
          </div>
        </div>
        {url ? <img src={url} alt={`${tile.title} flat layout`} className="mx-auto max-h-[78vh] w-full rounded-xl object-contain" /> : <p className="grid h-64 place-items-center text-sm opacity-70">Picture coming soon</p>}
      </div>
    </div>,
    document.body,
  );
}

/* Full-screen 360° walk-through, opened by clicking a room tile. Esc or the close button closes it. */
function TourModal({ slug, onClose }) {
  useEffect(() => {
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => { document.removeEventListener("keydown", onKey); document.body.style.overflow = prev; };
  }, [onClose]);
  return createPortal(
    <div className="fixed inset-0 z-[90] overflow-y-auto bg-white" role="dialog" aria-modal="true" aria-label="360° walk-through">
      <div className="sticky top-0 z-10 flex items-center justify-between border-b border-navy/10 bg-white/95 px-4 py-3 backdrop-blur">
        <span className="inline-flex items-center gap-2 font-serif text-lg text-navy"><Move3d className="h-5 w-5 text-orange" aria-hidden="true" />YUKINO 360° walk</span>
        <button onClick={onClose} className="inline-flex items-center gap-2 rounded-lg bg-navy px-4 py-2 text-sm font-semibold text-white"><X className="h-4 w-4" aria-hidden="true" />Close</button>
      </div>
      <div className="wrap pb-10"><VirtualTour initialSlug={slug} modal /></div>
    </div>,
    document.body,
  );
}
const promiseIcons = [BedDouble, Layers, Users, ShieldCheck];

export function RateCard({ showRooms = false, hideHeading = false }) {
  const { rows, single, charges, offer } = rateCard;
  const [tour, setTour] = useState(null);
  const [pic, setPic] = useState(null);
  return (
    <section className={hideHeading ? "mt-8" : "mt-16"} aria-labelledby="rate-card">
      {showRooms && (
        <ul className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          {roomTiles.map(([names, title, note, slug], i) => (
            <li key={title} data-reveal="up" style={{ "--d": `${i * 100}ms` }}>
              <button type="button" onClick={() => setPic({ names, title, note, slug })} aria-label={`View ${title} layout`} className="group block w-full text-left">
                <div className="relative overflow-hidden rounded-2xl shadow-lg">
                  <Photo name={names} label={`${title} room`} compact className="aspect-[4/3] w-full transition duration-700 group-hover:scale-105" />
                  <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 rounded-full bg-navy/85 px-3 py-1 text-xs font-semibold text-white"><Move3d className="h-4 w-4 text-orange" aria-hidden="true" />Tap to enlarge</span>
                </div>
                <div className="mt-3 text-center">
                  <span className="block font-serif text-xl">{title}</span>
                  <span className="text-sm opacity-70">{note}</span>
                </div>
              </button>
            </li>
          ))}
        </ul>
      )}
      {pic && !tour && <ImagePopup tile={pic} onClose={() => setPic(null)} onTour={() => setTour(pic.slug)} />}
      {tour && <TourModal slug={tour} onClose={() => { setTour(null); setPic(null); }} />}
      <div data-reveal="up" className={`max-w-2xl ${showRooms ? "mt-10" : ""}`}>
        {hideHeading ? <h2 id="rate-card" className="sr-only">Tentative rate card</h2> : <><h2 id="rate-card" className="text-3xl md:text-4xl">Tentative rate card</h2><span aria-hidden="true" className="rule mt-3 block" /></>}
        <p className="mt-3 opacity-80">Rent is per person per month and depends on the sharing option in the flat. Rates are tentative and may change before final confirmation.</p>
      </div>
      <div data-reveal="up" className="mt-8 overflow-x-auto rounded-2xl shadow-lg ring-1 ring-navy/10">
        <table className="w-full text-left">
          <caption className="sr-only">Tentative monthly rates by room sharing, with and without food</caption>
          <thead className="bg-navy text-white">
            <tr>
              <th scope="col" className="p-2.5 font-serif text-sm sm:p-4 sm:text-lg">Room sharing <span className="block text-xs font-sans opacity-75">Per flat</span></th>
              <th scope="col" className="p-2.5 font-serif text-sm sm:p-4 sm:text-lg">Without food <span className="block text-[10px] font-sans leading-tight opacity-75 sm:text-xs">Per person, per month</span></th>
              <th scope="col" className="bg-orange p-2.5 font-serif text-sm text-navy sm:p-4 sm:text-lg">With food <span className="block text-[10px] font-sans leading-tight opacity-80 sm:text-xs">Per person, per month</span></th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.label} className="border-b border-navy/10 odd:bg-white even:bg-mist">
                <th scope="row" className="p-2.5 font-serif text-sm sm:p-4 sm:text-lg">{r.label}</th>
                <td className="p-2.5 text-base font-semibold sm:p-4 sm:text-xl">{formatINR(r.withoutFood)}</td>
                <td className="bg-orange/10 p-2.5 text-base font-semibold sm:p-4 sm:text-xl">{formatINR(r.withFood)}</td>
              </tr>
            ))}
            <tr className="bg-orange/15">
              <th scope="row" className="p-2.5 font-serif text-sm sm:p-4 sm:text-lg">{single.label} <span className="block text-xs font-sans opacity-75">{single.note}</span></th>
              <td className="p-2.5 text-base font-semibold sm:p-4 sm:text-xl">{formatINR(single.withoutFood)}</td>
              <td className="p-2.5 text-base font-semibold sm:p-4 sm:text-xl">{formatINR(single.withFood)}</td>
            </tr>
          </tbody>
        </table>
      </div>
      <h3 data-reveal="up" className="mt-10 text-2xl">Additional charges</h3>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {charges.map(([title, when, amount, note], i) => (
          <li key={title} data-reveal="up" style={{ "--d": `${i * 100}ms` }} className="card p-5 text-ink">
            <p className="font-serif text-lg">{title}</p>
            {when && <p className="text-sm opacity-70">{when}</p>}
            <p className="mt-3 text-xl font-semibold text-navy">{amount}</p>
            {note && <p className="text-sm opacity-70">{note}</p>}
          </li>
        ))}
      </ul>
      <Link to="/booking" data-reveal="up" className="offer-badge mt-8 flex flex-wrap items-center justify-between gap-3 rounded-2xl bg-orange px-6 py-4 font-serif text-xl text-navy">
        <span>{offer}</span><span className="text-base font-sans font-semibold underline">Book your stay</span>
      </Link>
      {showRooms && (
        <ul className="mt-6 grid gap-3 rounded-2xl bg-navy p-4 text-white sm:grid-cols-2 lg:grid-cols-4">
          {roomPromises.map((t, i) => { const Icon = promiseIcons[i]; return <li key={t} data-reveal="zoom" className="flex items-center gap-3 text-sm"><Icon size={24} aria-hidden="true" className="shrink-0 text-orange" />{t}</li>; })}
        </ul>
      )}
    </section>
  );
}