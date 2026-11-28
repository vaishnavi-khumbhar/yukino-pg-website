import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { CTASection, FAQAccordion, PageHeader, Photo } from "../components/ui/index.jsx";
import { AmenityGrid, GalleryGrid, MealList, NearbyList, WaterPoints } from "../components/home/Blocks.jsx";
import { OfferCard, OfferTerms, PricingCalculator } from "../components/offers/index.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { about, faqs, galleryCategories, roomTypes, values } from "../data/content.js";
import { site } from "../config/site.js";
import { submitEnquiry } from "../services/api.js";
import { enquirySchema } from "../utils/validation.js";
import { whatsappLink } from "../utils/whatsapp.js";

function Page({ title, meta, intro, children, cta = true }) {
  usePageMeta(title, meta ?? intro);
  return <><PageHeader title={title}>{intro}</PageHeader><div className="wrap section">{children}</div>{cta && <CTASection />}</>;
}

export const About = () => (
  <Page title="More than a place to stay." meta="About YUKINO, premium PG and co-living in Hinjawadi Phase 1, Pune.">
    <div className="grid gap-10 lg:grid-cols-2"><div className="space-y-5 leading-relaxed">{about.map((p) => <p key={p}>{p}</p>)}</div><Photo name="common-area" label="common area" className="min-h-80 rounded-2xl" /></div>
    <dl className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <div key={t} className="border-t-2 border-orange pt-4"><dt className="font-serif text-xl">{t}</dt><dd className="mt-2 text-sm">{d}</dd></div>)}</dl>
  </Page>
);

export function Offers() {
  const { data, error } = useCatalog();
  return (
    <Page title="Pricing and offers" intro="Starting accommodation rent is ₹12,000 a month. Stay 3 or 6 months and pay less.">
      {error && <p role="alert">Offers could not load: {error}</p>}
      {data && <>
        <div className="grid gap-5 rounded-3xl bg-mist p-4 md:grid-cols-2">{data.offers.filter((o) => o.active).map((o) => <OfferCard key={o.id} offer={o} />)}</div>
        <OfferTerms />
        <div className="mt-10"><PricingCalculator catalog={data} /></div>
      </>}
    </Page>
  );
}

export const Amenities = () => <Page title="Amenities" intro="Everything you need, all in one place."><AmenityGrid /></Page>;

export const Food = () => (
  <Page title="Food and dining" intro="Breakfast, lunch and dinner, just like ghar ka khana.">
    <div className="grid gap-10 lg:grid-cols-2"><div><MealList /></div><div className="grid grid-cols-2 gap-4"><Photo name="food" label="meals" className="aspect-square rounded-2xl" /><Photo name="dining" label="dining area" className="aspect-square rounded-2xl" /><Photo name="kitchen" label="kitchen" className="col-span-2 aspect-[2/1] rounded-2xl" /></div></div>
  </Page>
);

export function Gallery() {
  const [filter, setFilter] = useState("All");
  return (
    <Page title="Photo gallery" intro="Rooms, shared spaces and facilities. Photographs are on the way.">
      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter photos">{["All", ...galleryCategories].map((c) => <button key={c} onClick={() => setFilter(c)} aria-pressed={c === filter} className={`min-h-11 rounded-lg px-4 text-sm ${c === filter ? "bg-navy text-white" : "bg-mist"}`}>{c}</button>)}</div>
      <GalleryGrid filter={filter} />
    </Page>
  );
}

const MapBlock = () => site.mapsEmbed
  ? <iframe title="YUKINO on Google Maps" src={site.mapsEmbed} loading="lazy" className="h-96 w-full rounded-2xl border-0" />
  : <div className="grid h-72 place-items-center rounded-2xl bg-mist p-6 text-center text-sm">Google Maps will appear here once the property link is added.</div>;

export const Location = () => (
  <Page title="Location and connectivity" intro="Hinjawadi Phase 1, Pune. Connected to everything that matters.">
    <div className="grid gap-10 lg:grid-cols-2"><div><p className="mb-4">{site.address || "Exact address to be shared soon."}</p><MapBlock /></div><div><h2 className="mb-4 text-2xl">Nearby categories</h2><NearbyList /></div></div>
  </Page>
);

export const Water = () => (
  <Page title="Advanced water treatment at YUKINO" meta="Water treatment and purified water supply at YUKINO, Hinjawadi." intro="Care begins with clean water. Better water, better living.">
    <p className="max-w-2xl leading-relaxed">Our water treatment facility is designed with a focus on water quality, hygiene and regular monitoring, giving residents greater confidence in one of the most important everyday essentials.</p>
    <div className="grid gap-10 lg:grid-cols-2"><WaterPoints /><div className="mt-8 grid grid-cols-2 gap-4"><Photo name="water-plant" label="water treatment plant" className="col-span-2 aspect-video rounded-2xl" /><Photo name="water-filter" label="filtration system" className="aspect-square rounded-2xl" /><Photo name="water-management" label="water management" className="aspect-square rounded-2xl" /></div></div>
    <h2 className="mt-14 text-2xl">Water quality test reports</h2>
    <p className="card mt-4 p-6 text-sm">No reports have been published yet. Verified reports will appear here once management uploads them.</p>
  </Page>
);

function Field({ label, error, children }) {
  return <label className="label">{label}{children}{error && <span role="alert" className="mt-1 block text-sm font-normal text-red-700">{error.message}</span>}</label>;
}

export function Contact() {
  const [params] = useSearchParams();
  const [status, setStatus] = useState(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(enquirySchema),
    defaultValues: { name: "", phone: "", email: "", sharing: params.get("sharing") ?? "", gender: "", checkIn: "", message: "" },
  });
  const send = handleSubmit(async (v) => {
    try {
      const { demo } = await submitEnquiry(v);
      setStatus(demo ? "Demo mode: your enquiry was checked but not sent. Connect Supabase to receive enquiries." : "Enquiry sent. We will contact you.");
    } catch (e) { setStatus(`Not sent: ${e.message}. Try again.`); }
  });
  const wa = whatsappLink();
  return (
    <Page title="Contact us" intro="Ask about availability, pricing or booking." cta={false}>
      <div className="grid gap-10 lg:grid-cols-2">
        <form onSubmit={send} noValidate className="grid gap-4 sm:grid-cols-2">
          <Field label="Full name" error={errors.name}><input className="field" autoComplete="name" {...register("name")} /></Field>
          <Field label="Mobile number" error={errors.phone}><input className="field" inputMode="tel" autoComplete="tel" {...register("phone")} /></Field>
          <Field label="Email" error={errors.email}><input className="field" type="email" autoComplete="email" {...register("email")} /></Field>
          <Field label="Sharing type" error={errors.sharing}><select className="field" {...register("sharing")}><option value="">Not sure yet</option>{roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></Field>
          <Field label="Gender" error={errors.gender}><select className="field" {...register("gender")}><option value="">Choose</option><option value="male">Male</option><option value="female">Female</option></select></Field>
          <Field label="Check-in date" error={errors.checkIn}><input className="field" type="date" {...register("checkIn")} /></Field>
          <div className="sm:col-span-2"><Field label="Message" error={errors.message}><textarea className="field py-2" rows="4" {...register("message")} /></Field></div>
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</button>
          {status && <p role="status" className="text-sm sm:col-span-2">{status}</p>}
        </form>
        <div>
          <p>{site.address || site.area}</p>
          <p className="mt-1 text-sm">{site.email || "Email address coming soon"}</p>
          <div className="my-5 flex flex-wrap gap-3">
            {site.phone ? <a className="btn btn-navy" href={`tel:${site.phone}`}>Call us</a> : <button className="btn btn-navy" disabled>Phone coming soon</button>}
            {wa ? <a className="btn btn-line" href={wa} target="_blank" rel="noreferrer">WhatsApp us</a> : <button className="btn btn-line" disabled>WhatsApp coming soon</button>}
          </div>
          <MapBlock />
        </div>
      </div>
    </Page>
  );
}

export const Faq = () => <Page title="Frequently asked questions"><div className="max-w-3xl"><FAQAccordion items={faqs} /></div></Page>;

function Policy({ title, points }) {
  return (
    <Page title={title} cta={false}>
      <p className="max-w-2xl rounded-xl border-l-4 border-orange bg-mist p-4 text-sm">Draft. Management has not yet supplied the final wording, so this page is not a binding policy.</p>
      <ul className="mt-6 max-w-2xl list-disc space-y-2 pl-5">{points.map((p) => <li key={p}>{p}</li>)}</ul>
    </Page>
  );
}
export const Terms = () => <Policy title="Terms and conditions" points={["The 3-month plan needs a minimum 3-month stay and 3 months' rent in advance.", "The 6-month plan needs a minimum 6-month stay and 6 months' rent in advance.", "Discounts apply to accommodation rent only. Deposit and additional charges are separate.", "Early-exit conditions: to be supplied by management.", "House rules: to be supplied by management."]} />;
export const Privacy = () => <Policy title="Privacy policy" points={["Enquiry and booking forms ask for your name, mobile number, email, gender and stay preferences, and optionally an emergency contact.", "Retention period, data sharing and how to request deletion: to be supplied by management."]} />;
export const Cancellation = () => <Policy title="Cancellation and refund policy" points={["Cancellation rules: to be supplied by management.", "Refund rules and timelines: to be supplied by management.", "Early exit from a long-stay plan: to be supplied by management."]} />;