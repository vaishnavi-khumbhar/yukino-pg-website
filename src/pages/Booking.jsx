import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Gauge, Snowflake } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { Breakdown, OfferTerms } from "../components/offers/index.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { findOffer, foodLabel, foodOptions, formatINR, quote, rentFor, rentUnit } from "../utils/pricing.js";
import { customerSchema, today } from "../utils/validation.js";
import { getAvailability, requestBooking } from "../services/api.js";
import { AC_NOTE, STARTING_RENT, roomTypes } from "../data/content.js";
import { isDemo } from "../config/site.js";


const durations = { 1: "Monthly", 3: "3-month plan", 6: "6-month plan" };
const KEY = "yukino:last-request";

function Field({ label, error, children }) {
  return <label className="label">{label}{children}{error && <span role="alert" className="mt-1 block text-sm font-normal text-red-700">{error.message}</span>}</label>;
}

export function Booking() {
  usePageMeta("Book your stay", "Check beds and request a booking at YUKINO, Hinjawadi.");
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { data: catalog, error: loadError } = useCatalog();
  const [stay, setStay] = useState({
    gender: params.get("gender") === "female" ? "female" : "male",
    sharing: roomTypes.some((r) => r.slug === params.get("sharing")) ? params.get("sharing") : roomTypes[0].slug,
    food: params.get("food") === "with" ? "with" : "without",
    checkIn: params.get("checkIn") ?? "",
    months: [1, 3, 6].includes(Number(params.get("months"))) ? Number(params.get("months")) : 1,
  });
  const [beds, setBeds] = useState({ state: "idle", count: null });
  const [sendState, setSendState] = useState({ busy: false, error: null });
  const form = useForm({ resolver: zodResolver(customerSchema), defaultValues: { name: "", phone: "", email: "", emergencyContact: "", requirements: "", accept: false } });
  const errors = form.formState.errors;
  const dateOk = stay.checkIn >= today();

  useEffect(() => {
    if (!dateOk || isDemo) return setBeds({ state: "idle", count: null });
    let live = true;
    setBeds({ state: "loading", count: null });
    getAvailability(stay).then((count) => live && setBeds({ state: "ok", count }), () => live && setBeds({ state: "error", count: null }));
    return () => { live = false; };
  }, [stay.gender, stay.sharing, stay.checkIn, stay.months]);

  if (loadError) return <p role="alert" className="wrap section">Booking could not load: {loadError}</p>;
  if (!catalog) return <div className="wrap section"><div className="h-96 animate-pulse rounded-2xl bg-mist" /></div>;

  const room = catalog.roomTypes.find((r) => r.slug === stay.sharing) ?? catalog.roomTypes[0];
  const q = quote({ monthlyRent: rentFor(room, stay.food) ?? STARTING_RENT, months: stay.months, offer: findOffer(catalog.offers, stay.months, room.slug), deposit: catalog.deposit, charges: catalog.charges });
  const set = (k, v) => setStay((s) => ({ ...s, [k]: v }));
  const canSend = dateOk && (isDemo || (beds.state === "ok" && beds.count > 0));

  // One page: stay + details + price. The button opens WhatsApp with every detail filled in.
  const send = form.handleSubmit(async (customer) => {
    if (!canSend) {
      const why = !stay.checkIn ? "Please choose your check-in date above." : !dateOk ? "Please choose today or a later date." : "No beds free for these dates. Try another date or sharing type.";
      return setSendState({ busy: false, error: why });
    }
    setSendState({ busy: true, error: null });
    try {
      const result = await requestBooking({ ...stay, ...customer });
      const record = { ...result, ...stay, ...customer, roomName: room.name, quote: q, estimate: rentFor(room, stay.food) == null };
      sessionStorage.setItem(KEY, JSON.stringify(record));
      navigate("/booking/confirmation");
    } catch (e) { setSendState({ busy: false, error: `Not sent: ${e.message}` }); }
  });

  const rentLabel = `Monthly rent (${room.rate ? `${rentUnit(room)}, ` : ""}${stay.food === "with" ? "with food" : "without food"})`;
  const estimateNote = rentFor(room, stay.food) == null && <p className="rounded-lg bg-mist p-3 text-sm">Estimate only. The {room.name} price is not published, so this uses the {formatINR(STARTING_RENT)} starting rent.</p>;
  const policyLinks = <p className="text-sm">Read the <Link className="underline" to="/terms" target="_blank">terms and early-exit conditions</Link> and the <Link className="underline" to="/cancellation" target="_blank">cancellation and refund policy</Link>. Final rules are still to be supplied by management.</p>;

  return (
    <div className="wrap section max-w-3xl">
      <h1 className="text-4xl md:text-5xl">Book your stay</h1>
      <motion.form initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} noValidate onSubmit={send} className="card mt-6 space-y-6 p-5 md:p-8">
        <div className="grid gap-4 sm:grid-cols-2">
          <Field label="Accommodation"><select className="field" value={stay.gender} onChange={(e) => set("gender", e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></Field>
          <Field label="Sharing type"><select className="field" value={room.slug} onChange={(e) => set("sharing", e.target.value)}>{catalog.roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></Field>
          <Field label="Food"><select className="field" value={stay.food} onChange={(e) => set("food", e.target.value)}>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Check-in date"><input type="date" className="field" min={today()} value={stay.checkIn} onChange={(e) => set("checkIn", e.target.value)} /></Field>
          <Field label="Duration"><select className="field" value={stay.months} onChange={(e) => set("months", Number(e.target.value))}>{Object.entries(durations).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
        </div>

        <div className="rounded-2xl bg-gradient-to-br from-navy to-[#12324f] p-5 text-white">
          <span className="inline-flex items-center gap-2 rounded-full bg-orange px-3 py-1 text-xs font-semibold tracking-wider text-navy uppercase"><Snowflake size={14} aria-hidden="true" />AC rooms</span>
          <p className="mt-3 text-sm text-white/80">Starting from</p>
          <p className="flex flex-wrap items-baseline gap-x-2"><span className="text-4xl font-bold text-orange md:text-5xl">{formatINR(STARTING_RENT)}</span><span className="text-base text-white/90">per bed / month</span></p>
          <p className="mt-3 flex items-center gap-2 border-t border-white/20 pt-3 text-sm text-white/85"><Gauge size={16} className="shrink-0 text-orange" aria-hidden="true" />{AC_NOTE.replace(/^\+\s*/, "")} (extra)</p>
        </div>

        <p role="status" className="rounded-lg bg-mist p-3 text-sm">
          {!stay.checkIn ? "Choose a check-in date." : !dateOk ? "Choose today or a later date." : isDemo ? "Bed availability will be confirmed by our team on WhatsApp."
            : beds.state === "loading" ? "Checking beds…" : beds.state === "error" ? "Could not check beds. Change a field to retry." : beds.count > 0 ? `${beds.count} beds free for these dates.` : "No beds free for these dates. Try another date or sharing type."}
        </p>

        <section aria-labelledby="price-h" className="space-y-3">
          <h2 id="price-h" className="text-2xl">{rentFor(room, stay.food) == null ? "Price estimate" : "Your price"}</h2>
          {estimateNote}<Breakdown q={q} rentLabel={rentLabel} />{stay.months > 1 && <OfferTerms />}
        </section>

        <section aria-labelledby="details-h" className="space-y-4">
          <h2 id="details-h" className="text-2xl">Your details</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Full name" error={errors.name}><input className="field" autoComplete="name" {...form.register("name")} /></Field>
            <Field label="Mobile number" error={errors.phone}><input className="field" inputMode="tel" autoComplete="tel" {...form.register("phone")} /></Field>
            <Field label="Email address" error={errors.email}><input className="field" type="email" autoComplete="email" {...form.register("email")} /></Field>
            <Field label="Emergency contact number (optional)" error={errors.emergencyContact}><input className="field" inputMode="tel" {...form.register("emergencyContact")} /></Field>
          </div>
          <Field label="Additional requirements (optional)" error={errors.requirements}><textarea rows="3" className="field py-2" {...form.register("requirements")} /></Field>
          {policyLinks}
          <label className="flex gap-3 text-sm"><input type="checkbox" className="mt-1 size-4" {...form.register("accept")} />I have read the policies shown above.</label>
          {errors.accept && <p role="alert" className="text-sm text-red-700">{errors.accept.message}</p>}
        </section>

        {sendState.error && <p role="alert" className="text-sm font-medium text-red-700">{sendState.error}</p>}
        <button className="btn btn-whatsapp w-full sm:w-auto" disabled={sendState.busy}><FaWhatsapp size={20} aria-hidden="true" />{sendState.busy ? "Opening WhatsApp…" : "Send details "}</button>
      </motion.form>
    </div>
  );
}

export function Confirmation() {
  usePageMeta("Booking request", "Your YUKINO booking request.");
  let r = null;
  try { r = JSON.parse(sessionStorage.getItem(KEY)); } catch { /* storage unavailable */ }
  if (!r) return <div className="wrap section"><h1 className="text-4xl">No booking request yet</h1><Link to="/booking" className="btn btn-primary mt-5">Start a booking</Link></div>;
  const rows = [["Booking ID", r.code ?? (r.demo ? "None (demo)" : "Shared by YUKINO")], ["Booking status", r.demo ? "Demo only, not sent" : r.whatsapp ? "Sent on WhatsApp, awaiting reply" : "Requested, awaiting approval"], ["Payment", "Nothing paid"], ["Name", r.name], ["Mobile", r.phone], ["Email", r.email], ["Room type", r.roomName], ["Food", foodLabel(r.food) || "Not chosen"], ["Accommodation", r.gender], ["Duration", durations[r.months]], ["Check-in date", r.checkIn]];
  return (
    <div className="wrap section max-w-2xl">
      <h1 className="text-4xl">{r.demo ? "Demo complete" : "Booking request received"}</h1>
      <p className="mt-3">{r.demo ? "Nothing was sent to YUKINO and no bed is held." : `This is not a confirmed booking. ${r.whatsapp ? "Your request opened in WhatsApp. If you did not press Send there, it has not reached us. " : ""}YUKINO will contact you to allot a bed and arrange payment.`}</p>
      <dl className="mt-6">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-navy/10 py-2 text-sm"><dt>{k}</dt><dd className="text-right font-medium break-all">{v}</dd></div>)}</dl>
      <h2 className="mt-8 mb-2 text-2xl">{r.estimate ? "Price estimate" : "Price"}</h2>
      <Breakdown q={r.quote} rentLabel={`Monthly rent (${foodLabel(r.food).toLowerCase() || "food not chosen"})`} />
      <button className="btn btn-navy no-print mt-6" onClick={() => window.print()}>Print</button>
    </div>
  );
}