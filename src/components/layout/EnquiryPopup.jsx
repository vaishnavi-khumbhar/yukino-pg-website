import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Check, Send, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { POPUP_DELAY_MS } from "../../config/site.js";
import { AC_NOTE, STARTING_RENT, roomTypes } from "../../data/content.js";
import { formatINR } from "../../utils/pricing.js";
import { submitEnquiry } from "../../services/api.js";
import { quickEnquirySchema } from "../../utils/validation.js";
import { foodOptions } from "../../utils/pricing.js";
import { whatsappLink } from "../../utils/whatsapp.js";
import { OPEN_ENQUIRY } from "../../utils/enquiryPopup.js";

const points = ["Fully furnished AC rooms", "Food facility available", "Male and female accommodation", "Up to 30% off on long stays"];

function Field({ label, error, children }) {
  return <label className="block text-xs font-semibold tracking-wider text-navy uppercase">{label}{children}{error && <span role="alert" className="mt-1 block text-sm font-normal tracking-normal text-red-700 normal-case">{error.message}</span>}</label>;
}

export default function EnquiryPopup() {
  const dialog = useRef(null);
  const { pathname } = useLocation();
  const path = useRef(pathname);
  path.current = pathname;
  const [status, setStatus] = useState(null);
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(quickEnquirySchema),
    defaultValues: { name: "", phone: "", gender: "", sharing: "", food: "", message: "" },
  });

  const open = () => {
    if (!dialog.current || dialog.current.open) return;
    setStatus(null);
    dialog.current.showModal();
  };

  useEffect(() => {
    window.addEventListener(OPEN_ENQUIRY, open);
    // Starts again on every page load or refresh. Waits (5 s at a time) while a booking or contact form is open.
    let timer;
    const tick = () => {
      if (/^\/(booking|contact)/.test(path.current) || document.querySelector("dialog[open]")) timer = setTimeout(tick, 5000);
      else open();
    };
    timer = setTimeout(tick, POPUP_DELAY_MS);
    return () => { window.removeEventListener(OPEN_ENQUIRY, open); clearTimeout(timer); };
  }, []);

  const send = handleSubmit(async (v) => {
    try {
      const { demo, whatsapp } = await submitEnquiry(v);
      setStatus(demo ? "Demo mode: your details were checked but not sent." : whatsapp ? "WhatsApp has opened with your details. Please press Send there so our team receives your enquiry." : "Enquiry sent. We will contact you.");
    } catch (e) { setStatus(`Not sent: ${e.message}. Try again.`); }
  });
  const input = "field !mt-2 text-sm font-normal tracking-normal normal-case";

  return (
    <dialog ref={dialog} aria-labelledby="enquiry-title" onClick={(e) => { if (e.target === dialog.current) dialog.current.close(); }}
      className="popup m-auto max-h-[92dvh] w-[min(94vw,52rem)] overflow-y-auto rounded-2xl bg-[#fbf9f6] p-0 text-ink shadow-2xl backdrop:bg-navy/70 backdrop:backdrop-blur-sm">
      <div className="relative grid md:grid-cols-[2fr_3fr]">
        <button type="button" onClick={() => dialog.current.close()} aria-label="Close enquiry form" className="absolute top-3 right-3 z-10 grid size-10 cursor-pointer place-items-center rounded-full bg-mist text-navy transition hover:rotate-90"><X size={20} /></button>
        <div className="page-head border-b-4 border-orange p-6 md:border-r-4 md:border-b-0 md:p-7">
          <p className="eyebrow">Quick enquiry</p>
          <h2 id="enquiry-title" className="mt-3 pr-8 text-2xl md:text-3xl">Find the right room for your stay</h2>
          <p className="mt-3 text-sm text-white/80">Share your details and our team will get back to you.</p>
          <p className="mt-3 inline-block rounded-full bg-orange px-3 py-1 text-sm font-semibold text-navy">AC rooms from {formatINR(STARTING_RENT)} / month</p>
          <p className="mt-1 text-xs text-white/80">{AC_NOTE}</p>
          <ul className="mt-5 hidden space-y-3 text-sm md:block">
            {points.map((p, i) => <li key={p} className="slide-in flex items-center gap-3" style={{ "--d": `${200 + i * 120}ms` }}><span className="grid size-5 shrink-0 place-items-center rounded-full bg-orange text-navy"><Check size={13} aria-hidden="true" /></span>{p}</li>)}
          </ul>
          <a href={whatsappLink()} target="_blank" rel="noreferrer" className="btn btn-whatsapp mt-5"><FaWhatsapp size={20} aria-hidden="true" />Chat on WhatsApp</a>
        </div>
        <form onSubmit={send} noValidate className="grid content-start gap-4 p-6 sm:grid-cols-2 md:p-7 md:pt-14">
          <Field label="Name *" error={errors.name}><input className={input} placeholder="Full name" autoComplete="name" {...register("name")} /></Field>
          <Field label="Phone *" error={errors.phone}><input className={input} placeholder="Mobile number" inputMode="tel" autoComplete="tel" {...register("phone")} /></Field>
          <Field label="Accommodation *" error={errors.gender}><select className={input} {...register("gender")}><option value="">Male or female</option><option value="male">Male</option><option value="female">Female</option></select></Field>
          <Field label="Sharing type" error={errors.sharing}><select className={input} {...register("sharing")}><option value="">Select (optional)</option>{roomTypes.map((r) => <option key={r.slug} value={r.slug}>{r.name}</option>)}</select></Field>
          <div className="sm:col-span-2"><Field label="Food package" error={errors.food}><select className={input} {...register("food")}><option value="">Not sure yet (optional)</option>{foodOptions.map(([k, l]) => <option key={k} value={k}>{l}</option>)}</select></Field></div>
          <div className="sm:col-span-2"><Field label="Message" error={errors.message}><textarea rows="3" className={`${input} py-2`} placeholder="Move-in date, food requirement, etc." {...register("message")} /></Field></div>
          <button className="btn btn-navy btn-edge sm:col-span-2" disabled={isSubmitting}>{isSubmitting ? "Sending…" : "Send enquiry"} <Send size={17} aria-hidden="true" /></button>
          {status && <p role="status" className="text-sm sm:col-span-2">{status}</p>}
        </form>
      </div>
    </dialog>
  );
}