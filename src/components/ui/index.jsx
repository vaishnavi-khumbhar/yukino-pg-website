import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { FaWhatsapp } from "react-icons/fa";
import { Scene } from "./Scene.jsx";
import { BASE } from "../../config/site.js";
import { openEnquiry } from "../../utils/enquiryPopup.js";
import { whatsappLink } from "../../utils/whatsapp.js";

export function SectionHeading({ title, children, as: Tag = "h2" }) {
  return (
    <div className="max-w-2xl" data-reveal="up">
      <Tag className="text-3xl leading-tight md:text-5xl">{title}</Tag>
      <span aria-hidden="true" className="rule mt-4 block" />
      {children && <p className="mt-4 leading-relaxed opacity-80">{children}</p>}
    </div>
  );
}

export function PageHeader({ title, children }) {
  return <div className="page-head py-16 md:py-24"><div className="wrap"><SectionHeading as="h1" title={title}>{children}</SectionHeading></div></div>;
}

const types = ["jpg", "jpeg", "png", "webp", "jfif", "avif"];

/**
 * Shows public/images/<name>.(jpg|jpeg|png|webp) when that file exists (or `src` from the database),
 * otherwise a labelled illustration. No code change is needed to add a photo.
 */
export function Photo({ src, name, label, className = "", eager = false, compact = false, imgClass = "", icon: Icon }) {
  const [attempt, setAttempt] = useState(0);
  const nameKey = [].concat(name || []).join("|");
  useEffect(() => { setAttempt(0); }, [nameKey, src]);
  const candidates = [].concat(name || []).flatMap((n) => types.map((t) => `${BASE}images/${n}.${t}`));
  const url = src || (attempt < candidates.length ? candidates[attempt] : null);
  if (!url && Icon) return (
    <div role="img" aria-label={`Placeholder. Photo to come: ${label}`} className={`relative grid place-items-center overflow-hidden bg-gradient-to-br from-navy via-[#14406b] to-navy ${className}`}>
      <Icon aria-hidden="true" strokeWidth={1.25} className="bob size-1/4 max-h-28 min-h-12 text-white/85" />
      {!compact && <span className="absolute bottom-2 left-2 rounded bg-black/55 px-2 py-1 text-[11px] text-white">Placeholder · photo coming soon</span>}
    </div>
  );
  if (!url) return <Scene label={label} className={className} compact={compact} />;
  return <img key={url} src={url} alt={label} loading={eager ? "eager" : "lazy"} onError={() => setAttempt(src ? candidates.length : attempt + 1)} className={`object-cover ${className} ${imgClass}`} />;
}

export function AnimatedCounter({ value }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(value);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
    let frame;
    const io = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now) => {
        const t = Math.min(1, Math.max(0, (now - start) / 1000));
        setShown(Math.round(value * (1 - (1 - t) ** 3)));
        if (t < 1) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    });
    io.observe(ref.current);
    return () => { io.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <span ref={ref}>{shown}</span>;
}

export function FAQAccordion({ items }) {
  return (
    <div className="divide-y divide-navy/15 border-y border-navy/15">
      {items.map(([q, a]) => (
        <details key={q} className="group">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-medium">
            {q}<span aria-hidden="true" className="text-2xl text-navy transition group-open:rotate-45">+</span>
          </summary>
          <p className="pb-5 leading-relaxed opacity-80">{a}</p>
        </details>
      ))}
    </div>
  );
}

export function CTASection() {
  const wa = whatsappLink();
  return (
    <section className="bg-white px-4 py-14 md:py-20">
      <div data-reveal="zoom" className="page-head mx-auto max-w-6xl rounded-3xl border-b-8 border-orange px-5 py-14 text-center shadow-2xl md:py-16">
        <h2 className="text-3xl md:text-5xl">Your new home in Pune is waiting.</h2>
        <p className="mt-4 text-white/80">Come see the rooms and picture yourself here.</p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link to="/booking" className="btn btn-primary">Check availability</Link>
          <button type="button" className="btn btn-glass" onClick={openEnquiry}>Enquire now</button>
          {wa && <a className="btn btn-whatsapp" href={wa} target="_blank" rel="noreferrer"><FaWhatsapp size={20} aria-hidden="true" />WhatsApp us</a>}
        </div>
      </div>
    </section>
  );
}