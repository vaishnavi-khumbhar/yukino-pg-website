import { Link } from "react-router-dom";
import { ClipboardCheck, Droplets, FlaskConical, GlassWater, Settings2, ShieldCheck, Waves } from "lucide-react";
import { CTASection, Photo } from "../components/ui/index.jsx";
import { usePageMeta } from "../hooks/usePageMeta.js";

/* Content comes from the brief. No test results, certificates or treatment stages are stated until management supplies them. */
const highlights = [
  [Waves, "Advanced Water Treatment Plant", "A treatment facility designed with a focus on water quality and hygiene."],
  [GlassWater, "Purified Water Supply", "Treated water for everyday use."],
  [ShieldCheck, "Water Quality Management", "A focus on water quality across the facility."],
  [FlaskConical, "Regular Water Quality Testing", "Regular monitoring gives residents greater confidence."],
  [Droplets, "Hygienic Water for Daily Use", "Clean water for everyday living."],
];

const bubbles = [
  ["6%", "14px", "0s", "9s", "18px"], ["14%", "8px", "2.2s", "11s", "-14px"], ["23%", "20px", "4s", "10s", "22px"],
  ["33%", "10px", "1.1s", "12s", "-18px"], ["44%", "16px", "5.5s", "9.5s", "14px"], ["53%", "7px", "3s", "11.5s", "-10px"],
  ["62%", "22px", "0.6s", "10.5s", "20px"], ["71%", "11px", "6.4s", "9s", "-20px"], ["80%", "15px", "2.8s", "12s", "16px"],
  ["88%", "9px", "4.6s", "10s", "-12px"], ["95%", "18px", "1.7s", "11s", "12px"],
];

const wavePath = "M0 60 Q300 0 600 60 T1200 60 T1800 60 T2400 60 V120 H0Z";

function WaveEdge({ className = "" }) {
  return (
    <div aria-hidden="true" className={`pointer-events-none absolute inset-x-0 bottom-0 h-20 overflow-hidden md:h-28 ${className}`}>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className="wave-b absolute bottom-0 h-full w-[200%] fill-white/25"><path d={wavePath} /></svg>
      <svg viewBox="0 0 2400 120" preserveAspectRatio="none" className="wave-a absolute -bottom-px h-[78%] w-[200%] fill-white"><path d={wavePath} /></svg>
    </div>
  );
}

function WaterHero() {
  return (
    <section className="water-hero relative overflow-hidden pb-28 pt-16 text-white md:pb-40 md:pt-24" aria-labelledby="water-title">
      {bubbles.map(([x, s, d, t, dx], i) => <span key={i} aria-hidden="true" className="bubble" style={{ "--x": x, "--s": s, "--d": d, "--t": t, "--dx": dx }} />)}
      <div className="wrap relative grid items-center gap-12 lg:grid-cols-[1.25fr_1fr]">
        <div>
          <p className="eyebrow rise">Better water. Better living.</p>
          <h1 id="water-title" className="mt-5 text-4xl leading-[1.08] sm:text-5xl md:text-6xl">
            <span className="line"><span style={{ "--d": "100ms" }}>Care begins</span></span>
            <span className="line"><span style={{ "--d": "260ms" }}>with <em className="gold not-italic">clean water.</em></span></span>
          </h1>
          <span aria-hidden="true" className="rule mt-6 block" />
          <p className="rise mt-6 max-w-xl text-lg leading-relaxed text-white/85" style={{ "--d": "500ms" }}>
            Our water treatment facility is designed with a focus on water quality, hygiene and regular monitoring, giving residents greater confidence in one of the most important everyday essentials.
          </p>
          <div className="rise mt-8 flex flex-wrap gap-3" style={{ "--d": "700ms" }}>
            <Link to="/booking" className="btn btn-primary">Check availability</Link>
            <Link to="/amenities" className="btn btn-glass">See all amenities</Link>
          </div>
        </div>
        <div className="relative mx-auto grid size-64 place-items-center sm:size-80" aria-hidden="true">
          <span className="ripple" /><span className="ripple" style={{ "--d": "1.2s" }} /><span className="ripple" style={{ "--d": "2.4s" }} />
          <div className="float relative grid size-40 place-items-center rounded-full bg-gradient-to-b from-[#9fe0ff] to-[#2a8fd0] text-navy shadow-[0_20px_60px_rgb(42_143_208/.55)] sm:size-52">
            <Droplets className="size-20 sm:size-24" strokeWidth={1.5} />
          </div>
        </div>
      </div>
      <WaveEdge />
    </section>
  );
}

function Highlights() {
  return (
    <section className="wrap section pt-8 md:pt-12" aria-labelledby="water-features">
      <div data-reveal="up" className="max-w-2xl">
        <h2 id="water-features" className="text-3xl leading-tight md:text-5xl">Advanced water treatment at YUKINO</h2>
        <span aria-hidden="true" className="rule mt-4 block" />
        <p className="mt-4 leading-relaxed opacity-80">One of YUKINO's premium living facilities, built around five things.</p>
      </div>
      <ul className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-6">
        {highlights.map(([Icon, title, text], i) => (
          <li key={title} data-reveal="up" style={{ "--d": `${(i % 3) * 120}ms` }} className={`${i < 3 ? "lg:col-span-2" : "lg:col-span-3"} ${i === 4 ? "sm:max-lg:col-span-2" : ""}`}>
            <div className="card lift water-card group relative h-full overflow-hidden p-6">
              <span className="water-fill" aria-hidden="true" />
              <span className="icon-box relative"><Icon aria-hidden="true" /></span>
              <h3 className="relative mt-5 text-xl">{title}</h3>
              <p className="relative mt-2 text-sm opacity-75">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

function Ribbon() {
  const items = highlights.map((h) => h[1]);
  return (
    <div className="ribbon ribbon-navy" aria-hidden="true">
      <div className="marquee flex w-max gap-4 pr-4">
        {[...items, ...items, ...items, ...items].map((t, i) => <span key={i} className="chip"><Droplets size={16} className="text-[#2a8fd0]" />{t}</span>)}
      </div>
    </div>
  );
}

function Showcase() {
  return (
    <section className="bg-mist" aria-labelledby="water-gallery">
      <div className="wrap section">
        <div data-reveal="up" className="max-w-2xl">
          <h2 id="water-gallery" className="text-3xl leading-tight md:text-5xl">See the facility</h2>
          <span aria-hidden="true" className="rule mt-4 block" />
          <p className="mt-4 leading-relaxed opacity-80">Photographs of the plant are on the way. Labelled illustrations hold the places until then.</p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-3">
          <div data-reveal="left" className="md:col-span-2"><Photo name="water-plant" label="water treatment plant" className="water-photo aspect-[4/3] w-full md:aspect-video rounded-2xl shadow-xl" /></div>
          <div data-reveal="right"><Photo name="water-filter" label="water filtration system" className="water-photo aspect-[4/5] w-full rounded-2xl shadow-xl sm:aspect-[4/3] md:aspect-auto md:h-full md:min-h-60" /></div>
        </div>
        <div className="mt-5 grid gap-5 md:grid-cols-2">
          <div data-reveal="up" className="card water-card relative flex h-full gap-4 overflow-hidden p-6">
            <span className="icon-box"><ClipboardCheck aria-hidden="true" /></span>
            <div>
              <h3 className="text-xl">Water quality test reports</h3>
              <p className="mt-2 text-sm leading-relaxed">No reports have been published yet. Verified reports will appear here once management uploads them. We do not show results or certifications until they are verified.</p>
            </div>
          </div>
          <div data-reveal="up" style={{ "--d": "120ms" }} className="card water-card relative flex h-full gap-4 overflow-hidden p-6">
            <span className="icon-box"><Settings2 aria-hidden="true" /></span>
            <div>
              <h3 className="text-xl">Water management information</h3>
              <p className="mt-2 text-sm leading-relaxed">Details on how water is managed at the property will be added here by the YUKINO team. Ask us anything about water before you book.</p>
              <Link to="/contact" className="mt-3 inline-block text-sm font-semibold text-navy underline decoration-orange decoration-2 underline-offset-4">Ask about water at YUKINO</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Water() {
  usePageMeta("Advanced water treatment at YUKINO", "Water treatment and purified water supply at YUKINO, Hinjawadi Phase 1, Pune. Care begins with clean water.");
  return (
    <>
      <WaterHero />
      <Highlights />
      <Ribbon />
      <Showcase />
      <CTASection />
    </>
  );
}