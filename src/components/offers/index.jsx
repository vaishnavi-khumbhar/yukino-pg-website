import { useState } from "react";
import { Link } from "react-router-dom";
import { findOffer, formatINR, quote } from "../../utils/pricing.js";
import { STARTING_RENT, offerTerms } from "../../data/content.js";

export function Breakdown({ q }) {
  const rows = [["Monthly rent", formatINR(q.monthlyRent)], ["Duration", `${q.months} month${q.months > 1 ? "s" : ""}`], ["Regular accommodation amount", formatINR(q.regular)],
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
  const [slug, setSlug] = useState("single");
  const [months, setMonths] = useState(3);
  const room = catalog.roomTypes.find((r) => r.slug === slug) ?? catalog.roomTypes[0];
  const rent = room.monthlyRent ?? STARTING_RENT;
  const q = quote({ monthlyRent: rent, months, offer: findOffer(catalog.offers, months, room.slug), deposit: catalog.deposit, charges: catalog.charges });
  return (
    <div className="card grid gap-8 p-6 text-ink md:grid-cols-2 md:p-8">
      <div>
        <h3 className="text-2xl">Estimate your stay</h3>
        <label className="label mt-5">Sharing type
          <select className="field" value={room.slug} onChange={(e) => setSlug(e.target.value)}>{catalog.roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select>
        </label>
        <label className="label mt-4">Duration
          <select className="field" value={months} onChange={(e) => setMonths(Number(e.target.value))}>
            <option value={1}>Monthly</option><option value={3}>3-month plan</option><option value={6}>6-month plan</option>
          </select>
        </label>
        {!room.monthlyRent && <p className="mt-4 text-sm">The price for {room.name} is not published yet, so this uses the {formatINR(rent)} starting rent. Your actual rent may be higher.</p>}
        <Link to={`/booking?sharing=${room.slug}&months=${months}`} className="btn btn-primary mt-5">Check availability</Link>
      </div>
      <Breakdown q={q} />
    </div>
  );
}
