import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { AirVent, ArrowRight, BedDouble, Building2, Cctv, Droplets, Sparkles, SquareParking, UserCheck, Users, Utensils, WashingMachine, Wifi, Zap } from "lucide-react";
import { HeroScene } from "../ui/Scene.jsx";
import { AnimatedCounter } from "../ui/index.jsx";
import { STARTING_RENT, amenities } from "../../data/content.js";
import { formatINR } from "../../utils/pricing.js";
import { BASE } from "../../config/site.js";

/** Returns the first public/images/hero.* that loads, or null (illustration is shown). */
function useHeroPhoto() {
  const [photo, setPhoto] = useState(null);
  useEffect(() => {
    let live = true;
    ["webp", "png", "jpeg", "jpg"].forEach((ext) => {
      const img = new Image();
      img.onload = () => live && setPhoto(img.src);
      img.src = `${BASE}images/hero.${ext}`;
    });
    return () => { live = false; };
  }, []);
  return photo;
}

const facts = [[Building2, "36", "furnished flats"], [BedDouble, "144", "beds"], [Utensils, "Food", "available"]];

export function HeroSection() {
  const photo = useHeroPhoto();
  return (
    <section className="relative overflow-hidden bg-navy text-white lg:min-h-[34rem]">
      <div className="absolute inset-0 hidden lg:block">
        {photo ? <img src={photo} alt="YUKINO bedroom" className="kenburns size-full object-cover" /> : <HeroScene className="size-full" />}
        <div className="absolute inset-0 bg-gradient-to-r from-navy via-navy/70 to-transparent" />
      </div>
      <div className="wrap relative pt-10 pb-8 lg:pt-8 lg:pb-24">
        <p className="rise eyebrow" style={{ "--d": "100ms" }}>Premium co-living in Hinjawadi</p>
        <h1 className="mt-4 text-[2.7rem] leading-[1.05] sm:text-6xl">
          <span className="line"><span style={{ "--d": "220ms" }}>Feel at Home,</span></span>
          <span className="line"><span style={{ "--d": "400ms" }} className="gold">Away from Home.</span></span>
        </h1>
        <p className="rise mt-4 max-w-lg leading-relaxed text-white/85" style={{ "--d": "620ms" }}>Comfortable, fully furnished PG accommodation in Pune designed for students and working professionals. Bring your bags and your dreams; your room is ready for both.</p>
        <p className="rise mt-4" style={{ "--d": "740ms" }}>Starting from <span className="font-serif text-3xl text-orange">{formatINR(STARTING_RENT)}</span> a month</p>
        <div className="rise mt-4 flex flex-wrap gap-3" style={{ "--d": "860ms" }}>
          <Link to="/rooms" className="btn btn-primary">Explore rooms <ArrowRight size={18} aria-hidden="true" className="arrow" /></Link>
          <Link to="/booking" className="btn btn-glass">Book your stay <ArrowRight size={18} aria-hidden="true" className="arrow" /></Link>
        </div>
      </div>
      <div className="relative lg:hidden">
        {photo ? <img src={photo} alt="YUKINO bedroom" className="aspect-[4/3] w-full object-cover" /> : <HeroScene viewBox="780 130 820 700" className="block aspect-[41/35] max-h-[28rem] w-full" />}
      </div>
      <ul className="relative grid grid-cols-3 gap-2 px-3 pt-3 pb-16 lg:absolute lg:top-6 lg:right-6 lg:flex lg:w-44 lg:flex-col lg:p-0">
        {facts.map(([Icon, big, small], i) => (
          <li key={small} className="rise" style={{ "--d": `${1000 + i * 180}ms` }}>
            <div className="float flex flex-col items-center gap-1 rounded-xl bg-white p-3 text-center text-ink shadow-xl lg:flex-row lg:gap-3 lg:px-4 lg:text-left" style={{ animationDelay: `${i * -1.4}s` }}>
              <span className="icon-box"><Icon aria-hidden="true" size={20} /></span>
              <p className="text-xs leading-tight"><strong className="block text-base">{big}</strong>{small}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

const icons = [BedDouble, AirVent, Wifi, Cctv, WashingMachine, Sparkles, Zap, SquareParking, Droplets];

export function Marquee() {
  const items = amenities.map(([, title], i) => [icons[i], title]);
  const row = (list, cls) => (
    <div className={`ribbon ${cls}`}>
      <div className="marquee flex w-max" aria-hidden="true">
        {[0, 1].map((n) => <ul key={n} className="flex gap-4 pr-4">{list.map(([Icon, t]) => <li key={t} className="chip"><Icon size={18} aria-hidden="true" />{t}</li>)}</ul>)}
      </div>
    </div>
  );
  return (
    <div className="mt-14 -rotate-1 select-none overflow-hidden py-3">
      <p className="sr-only">Amenities: {items.map(([, t]) => t).join(", ")}</p>
      {row(items, "ribbon-orange")}
      {row([...items].reverse(), "ribbon-navy")}
    </div>
  );
}

const stats = [[Building2, 36, "Fully furnished flats"], [BedDouble, 144, "Beds"], [Users, 4, "Sharing options"], [UserCheck, null, "Accommodation"]];

export function PropertyStats() {
  return (
    <section className="wrap py-14" aria-label="Property facts">
      <ul className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        {stats.map(([Icon, n, label], i) => (
          <li key={label} data-reveal="up" style={{ "--d": `${i * 140}ms` }}>
            <div className="stat shine group">
              <span className="stat-icon float" style={{ animationDelay: `${i * -1}s` }}><Icon size={28} aria-hidden="true" /></span>
              <p className="mt-4 font-serif leading-none">{n ? <span className="text-5xl md:text-6xl"><AnimatedCounter value={n} /></span> : <span className="block text-2xl leading-tight md:text-3xl">Male &amp; Female</span>}</p>
              <p className="mt-2 text-sm text-white/80">{label}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}