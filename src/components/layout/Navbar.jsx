import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Mail, MapPin, Menu, Phone, X } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { site, showPhone } from "../../config/site.js";
import { whatsappLink } from "../../utils/whatsapp.js";

const links = [["/", "Home"], ["/about", "About"], ["/rooms", "Rooms"], ["/amenities", "Amenities"], ["/water-treatment", "Pure Water"], ["/food", "Food"], ["/offers", "Offers"], ["/gallery", "Gallery"], ["/location", "Location"]];

function TopBar() {
  const wa = whatsappLink();
  const pill = "flex items-center gap-2 rounded-full bg-[#157a43] px-4 py-1.5 font-semibold whitespace-nowrap";
  const inner = <><FaWhatsapp size={17} aria-hidden="true" />WhatsApp Us</>;
  return (
    <div className="no-print bg-gradient-to-r from-navy via-[#14406b] to-navy text-xs text-white sm:text-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-5 py-2">
        <ul className="flex min-w-0 flex-wrap items-center gap-x-6 gap-y-1">
          <li className="hidden items-center gap-2 sm:flex"><Phone size={15} aria-hidden="true" className="text-orange" />{site.phone ? <><a href={`tel:${site.phone}`}>{showPhone(site.phone)}</a>{site.phone2 && <><span aria-hidden="true">|</span><a href={`tel:${site.phone2}`}>{showPhone(site.phone2)}</a></>}</> : "Phone coming soon"}</li>
          <li className="hidden items-center gap-2 lg:flex"><Mail size={15} aria-hidden="true" className="text-orange" />{site.email ? <a href={`mailto:${site.email}`}>{site.email}</a> : "Email coming soon"}</li>
          <li className="flex items-center gap-2"><MapPin size={15} aria-hidden="true" className="text-orange" />Near Wipro Circle, Hinjawadi, Pune</li>
        </ul>
        {wa ? <a href={wa} target="_blank" rel="noreferrer" className={pill}>{inner}</a> : <Link to="/contact" className={pill}>{inner}</Link>}
      </div>
    </div>
  );
}

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [progress, setProgress] = useState(0);
  const { pathname } = useLocation();
  useEffect(() => { setOpen(false); }, [pathname]);
  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      setProgress(window.scrollY / Math.max(1, document.documentElement.scrollHeight - window.innerHeight));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  return (
    <>
      <TopBar />
      <header className={`sticky top-0 z-40 border-b border-navy/10 bg-[#fbf9f6] transition-shadow ${scrolled ? "shadow-lg" : ""}`}>
        <div className="mx-auto flex h-[4.5rem] max-w-7xl items-center justify-between gap-4 px-5">
          <Link to="/" aria-label="YUKINO home" className={`logo-card relative z-10 self-start border-b-4 border-orange bg-white px-2 shadow-lg transition-all duration-300 ${scrolled ? "py-1" : "py-1.5"}`}>
            <img src={logo} alt="YUKINO, Comfort Community Care" width="900" height="264" className={`w-auto transition-all duration-300 ${scrolled ? "h-11 sm:h-12" : "h-14 sm:h-[4.5rem]"}`} />
          </Link>
          <nav aria-label="Main" className="hidden gap-5 font-serif text-[1.02rem] xl:flex">
            {links.map(([to, label]) => <NavLink key={to} to={to} end={to === "/"} className="navlink">{label}</NavLink>)}
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/contact" className="navlink hidden font-serif md:block">Contact</Link>
            <Link to="/booking" className="btn btn-navy btn-edge hidden sm:inline-flex">Book your stay <ArrowRight size={17} aria-hidden="true" className="arrow" /></Link>
            <button className="grid size-11 place-items-center rounded-lg bg-navy text-white xl:hidden" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Close menu" : "Open menu"}>
              {open ? <X /> : <Menu />}
            </button>
          </div>
        </div>
        <span aria-hidden="true" className="absolute bottom-0 left-0 h-[3px] w-full origin-left bg-orange" style={{ transform: `scaleX(${progress})` }} />
        <AnimatePresence>
          {open && (
            <motion.nav id="mobile-menu" aria-label="Mobile" initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden border-t border-navy/10 xl:hidden">
              <div className="wrap flex max-h-[calc(100dvh-5rem)] flex-col overflow-y-auto py-3 pt-8">
                {[...links, ["/contact", "Contact"]].map(([to, label], i) => <NavLink key={to} to={to} end={to === "/"} style={{ "--d": `${i * 50}ms` }} className={({ isActive }) => `slide-in border-b border-navy/10 py-3 font-serif text-lg ${isActive ? "text-[#b35f00]" : ""}`}>{label}</NavLink>)}
                <Link to="/booking" className="btn btn-primary mt-3">Book your stay</Link>
              </div>
            </motion.nav>
          )}
        </AnimatePresence>
      </header>
    </>
  );
}