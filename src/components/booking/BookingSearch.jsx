import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { roomTypes } from "../../data/content.js";
import { today } from "../../utils/validation.js";
import { foodOptions } from "../../utils/pricing.js";

export default function BookingSearch() {
  const navigate = useNavigate();
  const [v, setV] = useState({ gender: "male", sharing: roomTypes[0].slug, food: "without", checkIn: "", months: "1" });
  const bind = (k) => ({ value: v[k], onChange: (e) => setV({ ...v, [k]: e.target.value }) });
  return (
    <form onSubmit={(e) => { e.preventDefault(); navigate(`/booking?${new URLSearchParams(v)}`); }}
      className="card grid gap-4 p-5 shadow-xl sm:grid-cols-2 lg:grid-cols-6 lg:items-end" aria-label="Check availability">
      <label className="label">Accommodation<select className="field" {...bind("gender")}><option value="male">Male</option><option value="female">Female</option></select></label>
      <label className="label">Sharing type<select className="field" {...bind("sharing")}>{roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></label>
      <label className="label">Food<select className="field" {...bind("food")}>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></label>
      <label className="label">Check-in date<input type="date" required min={today()} className="field" {...bind("checkIn")} /></label>
      <label className="label">Duration<select className="field" {...bind("months")}><option value="1">Monthly</option><option value="3">3 months</option><option value="6">6 months</option></select></label>
      <button className="btn btn-primary sm:col-span-2 lg:col-span-1">Check availability</button>
    </form>
  );
}