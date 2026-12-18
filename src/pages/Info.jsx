import { useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Dumbbell, DoorOpen, Laptop, Sofa, Utensils, MapPin, Phone, Mail, Navigation } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { CTASection, FAQAccordion, PageHeader, Photo } from "../components/ui/index.jsx";
import { Advantage, AmenityGrid, FoodCommitments, GalleryGrid, MealList, NearbyList } from "../components/home/Blocks.jsx";
import { OfferCard, OfferTerms, PricingCalculator, RateCard } from "../components/offers/index.jsx";
import { useCatalog } from "../hooks/useCatalog.js";
import { usePageMeta } from "../hooks/usePageMeta.js";
import { AC_NOTE, STARTING_RENT, about, amenities, amenityGroups, belong, faqs, galleryCategories, roomTypes, values } from "../data/content.js";
import { foodOptions, formatINR } from "../utils/pricing.js";
import { moreIcons } from "../components/ui/amenityIcons.js";
import { site, showPhone } from "../config/site.js";
import { submitEnquiry } from "../services/api.js";
import { enquirySchema } from "../utils/validation.js";
import { whatsappLink } from "../utils/whatsapp.js";

function Page({ title, meta, intro, children, cta = true }) {
  usePageMeta(title, meta ?? intro);
  return <><PageHeader title={title}>{intro}</PageHeader><div className="wrap section">{children}</div>{cta && <CTASection />}</>;
}

export const About = () => (
  <Page title="More than a place to stay." meta="About YUKINO, premium PG and co-living near Wipro Circle, Hinjawadi, Pune.">
    <div className="grid gap-10 lg:grid-cols-2"><div className="space-y-5 leading-relaxed">{about.map((p) => <p key={p}>{p}</p>)}</div><Photo name="building" label="the YUKINO building" className="aspect-[4/5] w-full rounded-2xl shadow-xl" /></div>
    <dl className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">{values.map(([t, d]) => <div key={t} className="border-t-2 border-orange pt-4"><dt className="font-serif text-xl">{t}</dt><dd className="mt-2 text-sm">{d}</dd></div>)}</dl>
    <div className="mt-20"><Advantage /></div>
    <section className="mt-20 rounded-3xl bg-mist p-6 text-center md:p-12" aria-labelledby="belong">
      <h2 id="belong" data-reveal="up" className="text-3xl md:text-5xl">More than a stay, a place to belong.</h2>
      <ul className="mt-8 grid gap-6 sm:grid-cols-3">{belong.map(([key, t], i) => { const Icon = moreIcons[key]; return <li key={key} data-reveal="up" style={{ "--d": `${i * 120}ms` }} className="flex flex-col items-center gap-3"><span className="icon-box"><Icon aria-hidden="true" /></span><span className="font-serif text-xl">{t}</span></li>; })}</ul>
    </section>
  </Page>
);

export function Offers() {
  const { data, error } = useCatalog();
  return (
    <Page title="Pricing and offers" intro={`AC rooms start from ${formatINR(STARTING_RENT)} a month ${AC_NOTE}. Stay 3 or 6 months and pay less.`}>
      <RateCard />
      {error && <p role="alert" className="mt-10">Offers could not load: {error}</p>}
      {data && <div className="mt-16">
        <h2 className="mb-6 text-3xl md:text-4xl">Stay longer, pay less</h2>
        <div className="grid gap-5 rounded-3xl bg-mist p-4 md:grid-cols-2">{data.offers.filter((o) => o.active).map((o) => <OfferCard key={o.id} offer={o} />)}</div>
        <OfferTerms />
        <div className="mt-10"><PricingCalculator catalog={data} /></div>
      </div>}
    </Page>
  );
}

const spaces = [
  [["rooftop-dining", "gallery-dining"], "rooftop dining hall with scenic view and cafe-style seating", Utensils, "Rooftop dining hall. Cafe-style seating, not just tables and chairs.", "h-60 md:h-72"],
  [["rooftop-gym"], "rooftop gym", Dumbbell, "Rooftop gym", "h-60 md:h-72"],
  [["working-space", "gallery-common-areas"], "designated working space", Laptop, "Designated working space", "aspect-[4/3]"],
  [["flat-hall"], "hall inside the flat", Sofa, "Hall in every flat", "aspect-[4/3]"],
  [["flat-balcony", "gallery-property"], "glass-view balcony", DoorOpen, "Glass-view balcony", "aspect-[4/3]"],
];

export const Amenities = () => (
  <Page title="Amenities" intro="More than amenities, it is a lifestyle. Every facility is thoughtfully curated to make everyday living comfortable, convenient and truly enriching, and all of it is included in your stay.">
    {amenityGroups.map(([group, title, text], i) => {
      const items = amenities.filter((a) => a[3] === group);
      return (
        <section key={group} className={i ? "mt-16" : ""} aria-labelledby={`am-${group}`}>
          <div data-reveal="up" className="max-w-2xl"><h2 id={`am-${group}`} className="text-3xl md:text-4xl">{title}</h2><span aria-hidden="true" className="rule mt-3 block" /><p className="mt-3 opacity-80">{text}</p></div>
          <AmenityGrid items={items} cols={items.length % 3 === 0 ? "lg:grid-cols-3" : "lg:grid-cols-2"} />
        </section>
      );
    })}
    <section className="mt-20" aria-labelledby="am-spaces">
      <div data-reveal="up" className="max-w-2xl"><h2 id="am-spaces" className="text-3xl md:text-4xl">Spaces to relax, work and eat</h2><span aria-hidden="true" className="rule mt-3 block" /><p className="mt-3 opacity-80">Photographs are on the way. Placeholders mark each space until then.</p></div>
      <div className="mt-8 grid gap-4 md:grid-cols-3">
        {spaces.map(([name, label, Icon, caption, cls], i) => (
          <figure key={name[0]} data-reveal={i % 2 ? "right" : "left"} className={`group relative overflow-hidden rounded-2xl shadow-lg ${i === 0 ? "md:col-span-2" : ""}`}>
            <Photo name={name} label={label} icon={Icon} compact className={`w-full transition duration-700 group-hover:scale-105 ${cls}`} />
            <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-navy/90 to-transparent p-4 pt-10 font-serif text-lg text-white">{caption}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  </Page>
);

export const Food = () => (
  <Page title="Food and dining" intro="Breakfast, lunch and dinner, just like ghar ka khana.">
    <div className="grid gap-10 lg:grid-cols-2"><div><MealList /></div><div className="grid grid-cols-2 gap-4"><Photo name="food" label="meals" className="aspect-square rounded-2xl" /><Photo name="dining" label="dining area" className="aspect-square rounded-2xl" /><Photo name="kitchen" label="kitchen" className="col-span-2 aspect-[2/1] rounded-2xl" /></div></div>
    <FoodCommitments />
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

// Uses images/location-qr.png; if the file was saved as .jpeg or .jpg it tries those next.
const qrFallback = (e) => {
  const img = e.currentTarget, exts = ["jpeg", "jpg"], i = Number(img.dataset.try || 0);
  if (i < exts.length) { img.dataset.try = i + 1; img.src = `${import.meta.env.BASE_URL}images/location-qr.${exts[i]}`; } else img.style.display = "none";
};

const mapsSearch = () => `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(site.address || "YUKINO, Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune")}`;

function InfoRow({ icon: Icon, children }) {
  return <li className="flex items-start gap-4"><span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange/15 text-orange"><Icon className="h-6 w-6" aria-hidden="true" /></span><div className="pt-1 text-base leading-relaxed">{children}</div></li>;
}

// Shows the Google Maps iframe when VITE_MAPS_EMBED_URL is set; otherwise a highlighted address card (no empty map box).
const MapBlock = () => {
  if (site.mapsEmbed) return <iframe title="YUKINO on Google Maps" src={site.mapsEmbed} loading="lazy" className="h-96 w-full rounded-2xl border-0" />;
  const wa = whatsappLink();
  return (
    <div data-reveal="up" className="rounded-2xl border-2 border-orange/40 bg-navy p-6 text-white shadow-xl">
      <h2 className="font-serif text-2xl">Find YUKINO</h2>
      <ul className="mt-5 space-y-5">
        <InfoRow icon={MapPin}><b className="block text-lg">Address</b>{site.address || "Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune"}</InfoRow>
        <InfoRow icon={Phone}><b className="block text-lg">Call us</b>{site.phone ? <><a href={`tel:${site.phone}`}>{showPhone(site.phone)}</a>{site.phone2 && <> | <a href={`tel:${site.phone2}`}>{showPhone(site.phone2)}</a></>}</> : "Phone number coming soon"}</InfoRow>
        {site.email && <InfoRow icon={Mail}><b className="block text-lg">Email</b><a href={`mailto:${site.email}`} className="break-all">{site.email}</a></InfoRow>}
        {wa && <InfoRow icon={FaWhatsapp}><b className="block text-lg">WhatsApp</b><a href={wa} target="_blank" rel="noreferrer">Chat with us</a></InfoRow>}
      </ul>
      <a className="btn btn-primary mt-6" href={mapsSearch()} target="_blank" rel="noreferrer"><Navigation className="mr-2 h-5 w-5" aria-hidden="true" />Open in Google Maps</a>
      <div className="mt-6 flex items-center gap-5 border-t border-white/15 pt-6">
        <img src={`${import.meta.env.BASE_URL}images/location-qr.png`} alt="QR code. Scan to open the YUKINO location." loading="lazy" onError={qrFallback} className="w-36 shrink-0 rounded-xl sm:w-44" />
        <p className="text-sm leading-relaxed text-white/85">Scan this QR code with your phone camera to open our location.</p>
      </div>
    </div>
  );
};

export const Location = () => (
  <Page title="Location and connectivity" intro="Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune. Connected to everything that matters.">
    <div className="grid gap-10 lg:grid-cols-2"><div><MapBlock /><Photo name="building" label="the YUKINO building" className="mt-6 aspect-[4/5] w-full rounded-2xl shadow-xl" /></div><div><h2 className="mb-4 text-2xl">Why this location works</h2><NearbyList /></div></div>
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
    defaultValues: { name: "", phone: "", email: "", sharing: params.get("sharing") ?? "", food: params.get("food") ?? "", gender: "", checkIn: "", message: "" },
  });
  const send = handleSubmit(async (v) => {
    try {
      const { demo, whatsapp } = await submitEnquiry(v);
      setStatus(demo ? "Demo mode: your enquiry was checked but not sent." : whatsapp ? "WhatsApp has opened with your details. Please press Send there so our team receives your enquiry." : "Enquiry sent. We will contact you.");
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
          <Field label="Food" error={errors.food}><select className="field" {...register("food")}><option value="">Not sure yet</option>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field>
          <Field label="Gender" error={errors.gender}><select className="field" {...register("gender")}><option value="">Choose</option><option value="male">Male</option><option value="female">Female</option></select></Field>
          <Field label="Check-in date" error={errors.checkIn}><input className="field" type="date" {...register("checkIn")} /></Field>
          <div className="sm:col-span-2"><Field label="Message" error={errors.message}><textarea className="field py-2" rows="4" {...register("message")} /></Field></div>
          <button className="btn btn-primary" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"}</button>
          {status && <p role="status" className="text-sm sm:col-span-2">{status}</p>}
        </form>
        <div>
          <MapBlock />
          {site.mapsEmbed && (
            <div className="mt-5 flex flex-wrap gap-3">
              {site.phone && <a className="btn btn-navy" href={`tel:${site.phone}`}>Call {showPhone(site.phone)}</a>}
              {site.phone2 && <a className="btn btn-navy" href={`tel:${site.phone2}`}>Call {showPhone(site.phone2)}</a>}
              {wa && <a className="btn btn-line" href={wa} target="_blank" rel="noreferrer">WhatsApp us</a>}
            </div>
          )}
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