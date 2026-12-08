import { useState } from "react";
import { Link } from "react-router-dom";
import { BedDouble, Layers, ShieldCheck, Users } from "lucide-react";
import { Photo } from "../ui/index.jsx";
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

/* One tile per row of the rate table, in the same order. Older photo names are used as a fallback. */
const roomTiles = [
  [["room-six-sharing", "room-four"], "6 Sharing", "Per flat"],
  [["room-four-sharing", "room-triple"], "4 Sharing", "Per flat"],
  [["room-two-sharing", "room-double"], "2 Sharing", "Per flat"],
  [["room-single-person", "room-single"], "Single Person", "Whole flat"],
];
const promiseIcons = [BedDouble, Layers, Users, ShieldCheck];

export function RateCard({ showRooms = false, hideHeading = false }) {
  const { rows, single, charges, offer } = rateCard;
  return (
    <section className={hideHeading ? "mt-8" : "mt-16"} aria-labelledby="rate-card">
      {showRooms && (
        <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {roomTiles.map(([names, title, note], i) => (
            <li key={title} data-reveal="up" style={{ "--d": `${i * 100}ms` }}>
              <figure className="group">
                <div className="overflow-hidden rounded-2xl shadow-lg">
                  <Photo name={names} label={`${title} room`} compact className="aspect-[4/3] w-full transition duration-700 group-hover:scale-105" />
                </div>
                <figcaption className="mt-3 text-center">
                  <span className="block font-serif text-xl">{title}</span>
                  <span className="text-sm opacity-70">{note}</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      )}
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