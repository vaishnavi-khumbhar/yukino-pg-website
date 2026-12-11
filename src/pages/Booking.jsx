import { useEffect, useState } from "react";
import { Link, useNavigate, useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion } from "framer-motion";
import { Snowflake, Gauge } from "lucide-react";
import { Breakdown, OfferTerms } from "../components/offers/index.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { findOffer, foodLabel, foodOptions, formatINR, quote, rentFor, rentUnit } from "../utils/pricing.js";
import { customerSchema, today } from "../utils/validation.js";
import { getAvailability, requestBooking } from "../services/api.js";
import { AC_NOTE, STARTING_RENT, roomTypes } from "../data/content.js";
import { isDemo } from "../config/site.js";

const steps = ["Stay", "Price", "Your details", "Review"];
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
  const [step, setStep] = useState(0);
  const [stay, setStay] = useState({
    gender: params.get("gender") === "female" ? "female" : "male",
    sharing: roomTypes.some((r) => r.slug === params.get("sharing")) ? params.get("sharing") : roomTypes[0].slug,
    food: params.get("food") === "with" ? "with" : "without",
    checkIn: params.get("checkIn") ?? "",
    months: [1, 3, 6].includes(Number(params.get("months"))) ? Number(params.get("months")) : 1,
  });
  const [beds, setBeds] = useState({ state: "idle", count: null });
  const [customer, setCustomer] = useState(null);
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
  const canContinue = dateOk && (isDemo || (beds.state === "ok" && beds.count > 0));

  const send = async () => {
    setSendState({ busy: true, error: null });
    try {
      const result = await requestBooking({ ...stay, ...customer });
      const record = { ...result, ...stay, ...customer, roomName: room.name, quote: q, estimate: rentFor(room, stay.food) == null };
      sessionStorage.setItem(KEY, JSON.stringify(record));
      navigate("/booking/confirmation");
    } catch (e) { setSendState({ busy: false, error: e.message }); }
  };

  const rentLabel = `Monthly rent (${room.rate ? `${rentUnit(room)}, ` : ""}${stay.food === "with" ? "with food" : "without food"})`;
  const estimateNote = rentFor(room, stay.food) == null && <p className="rounded-lg bg-mist p-3 text-sm">Estimate only. The {room.name} price is not published, so this uses the {formatINR(STARTING_RENT)} starting rent.</p>;
  const policyLinks = <p className="text-sm">Read the <Link className="underline" to="/terms" target="_blank">terms and early-exit conditions</Link> and the <Link className="underline" to="/cancellation" target="_blank">cancellation and refund policy</Link>. Final rules are still to be supplied by management.</p>;

  return (
    <div className="wrap section max-w-3xl">
      <h1 className="text-4xl md:text-5xl">Book your stay</h1>
      <ol className="mt-6 grid grid-cols-4 gap-2 text-xs sm:text-sm">{steps.map((s, i) => <li key={s} aria-current={i === step ? "step" : undefined} className={`border-t-4 pt-2 ${i <= step ? "border-orange font-medium" : "border-mist"}`}>{s}</li>)}</ol>
      <motion.div key={step} initial={{ opacity: 0, x: 12 }} animate={{ opacity: 1, x: 0 }} className="card mt-6 space-y-5 p-5 md:p-8">
        {step === 0 && <>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Accommodation"><select className="field" value={stay.gender} onChange={(e) => set("gender", e.target.value)}><option value="male">Male</option><option value="female">Female</option></select></Field>
            <Field label="Sharing type"><select className="field" value={room.slug} onChange={(e) => set("sharing", e.target.value)}>{catalog.roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></Field>
            <Field label="Food"><select className="field" value={stay.food} onChange={(e) => set("food", e.target.value)}>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
            <Field label="Check-in date"><input type="date" className="field" min={today()} value={stay.checkIn} onChange={(e) => set("checkIn", e.target.value)} /></Field>
            <Field label="Duration"><select className="field" value={stay.months} onChange={(e) => set("months", Number(e.target.value))}>{Object.entries(durations).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></Field>
          </div>
          <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-navy to-[#0b2a3d] p-5 text-white shadow-lg">
            <span aria-hidden="true" className="absolute -right-6 -top-6 h-24 w-24 rounded-full bg-orange/20" />
            <span className="inline-flex items-center gap-1.5 rounded-full bg-orange px-3 py-1 text-xs font-bold uppercase tracking-wide text-navy"><Snowflake className="h-3.5 w-3.5" aria-hidden="true" />AC rooms</span>
            <p className="mt-3 text-sm text-white/80">Starting from</p>
            <p className="flex flex-wrap items-baseline gap-x-2"><span className="font-serif text-4xl font-semibold text-orange">{formatINR(STARTING_RENT)}</span><span className="text-base font-semibold">per bed / month</span></p>
            <p className="mt-3 flex items-start gap-2 border-t border-white/15 pt-3 text-xs text-white/85"><Gauge className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />{AC_NOTE.replace(/^\+\s*/, "")} (extra)</p>
          </div>
          <p role="status" className="rounded-lg bg-mist p-3 text-sm">
            {!stay.checkIn ? "Choose a check-in date." : !dateOk ? "Choose today or a later date." : isDemo ? "Live availability is not connected. You can try the booking steps, but no bed is checked or held."
              : beds.state === "loading" ? "Checking beds…" : beds.state === "error" ? "Could not check beds. Change a field to retry." : beds.count > 0 ? `${beds.count} beds free for these dates.` : "No beds free for these dates. Try another date or sharing type."}
          </p>
          <button className="btn btn-primary" disabled={!canContinue} onClick={() => setStep(1)}>See price</button>
        </>}
        {step === 1 && <>
          {estimateNote}<Breakdown q={q} rentLabel={rentLabel} />{stay.months > 1 && <OfferTerms />}
          <div className="flex gap-3"><button className="btn btn-line" onClick={() => setStep(0)}>Back</button><button className="btn btn-primary" onClick={() => setStep(2)}>Add your details</button></div>
        </>}
        {step === 2 && <form noValidate onSubmit={form.handleSubmit((v) => { setCustomer(v); setStep(3); })} className="space-y-4">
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
          <div className="flex gap-3"><button type="button" className="btn btn-line" onClick={() => setStep(1)}>Back</button><button className="btn btn-primary">Review request</button></div>
        </form>}
        {step === 3 && customer && <>
          <p>{customer.name}, {customer.phone}, {customer.email}</p>
          <p>{room.name}, {foodLabel(stay.food).toLowerCase()}, {stay.gender} accommodation, {durations[stay.months].toLowerCase()}, check-in {stay.checkIn}</p>
          {estimateNote}<Breakdown q={q} rentLabel={rentLabel} />{policyLinks}
          <p className="text-sm">Online payment is not switched on yet. Sending this does not charge you or confirm a bed.</p>
          {sendState.error && <p role="alert" className="text-sm text-red-700">Not sent: {sendState.error}</p>}
          <div className="flex gap-3"><button className="btn btn-line" onClick={() => setStep(2)}>Back</button><button className="btn btn-primary" onClick={send} disabled={sendState.busy}>{sendState.busy ? "Sending…" : "Send booking request"}</button></div>
        </>}
      </motion.div>
    </div>
  );
}

export function Confirmation() {
  usePageMeta("Booking request", "Your YUKINO booking request.");
  let r = null;
  try { r = JSON.parse(sessionStorage.getItem(KEY)); } catch { /* storage unavailable */ }
  if (!r) return <div className="wrap section"><h1 className="text-4xl">No booking request yet</h1><Link to="/booking" className="btn btn-primary mt-5">Start a booking</Link></div>;
  const rows = [["Booking ID", r.code ?? "None (demo)"], ["Booking status", r.demo ? "Demo only, not sent" : "Requested, awaiting approval"], ["Payment", "Nothing paid"], ["Name", r.name], ["Mobile", r.phone], ["Email", r.email], ["Room type", r.roomName], ["Food", foodLabel(r.food) || "Not chosen"], ["Accommodation", r.gender], ["Duration", durations[r.months]], ["Check-in date", r.checkIn]];
  return (
    <div className="wrap section max-w-2xl">
      <h1 className="text-4xl">{r.demo ? "Demo complete" : "Booking request received"}</h1>
      <p className="mt-3">{r.demo ? "Nothing was sent to YUKINO and no bed is held." : "This is not a confirmed booking. YUKINO will contact you to allot a bed and arrange payment."}</p>
      <dl className="mt-6">{rows.map(([k, v]) => <div key={k} className="flex justify-between gap-4 border-b border-navy/10 py-2 text-sm"><dt>{k}</dt><dd className="text-right font-medium break-all">{v}</dd></div>)}</dl>
      <h2 className="mt-8 mb-2 text-2xl">{r.estimate ? "Price estimate" : "Price"}</h2>
      <Breakdown q={r.quote} rentLabel={`Monthly rent (${foodLabel(r.food).toLowerCase() || "food not chosen"})`} />
      <button className="btn btn-navy no-print mt-6" onClick={() => window.print()}>Print</button>
    </div>
  );
}