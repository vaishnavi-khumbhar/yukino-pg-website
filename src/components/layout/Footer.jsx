import { Link } from "react-router-dom";
import { MapPin, Phone, Mail, Globe } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import logo from "../../assets/logo.png";
import { site, showPhone } from "../../config/site.js";
import { whatsappLink } from "../../utils/whatsapp.js";

const columns = [
  ["Stay", [["/rooms", "Accommodation"], ["/offers", "Offers"], ["/amenities", "Amenities"], ["/food", "Food and dining"], ["/water-treatment", "Water treatment"]]],
  ["YUKINO", [["/about", "About"], ["/gallery", "Gallery"], ["/location", "Location"], ["/faq", "FAQ"], ["/contact", "Contact"]]],
  ["Policies", [["/terms", "Terms and conditions"], ["/privacy", "Privacy policy"], ["/cancellation", "Cancellation and refunds"]]],
];

// Uses images/location-qr.png; if the file was saved as .jpeg or .jpg it tries those next.
const qrFallback = (e) => {
  const img = e.currentTarget, exts = ["jpeg", "jpg"], i = Number(img.dataset.try || 0);
  if (i < exts.length) { img.dataset.try = i + 1; img.src = `${import.meta.env.BASE_URL}images/location-qr.${exts[i]}`; } else img.style.display = "none";
};

const row = "mt-3 flex items-start justify-center gap-3 text-base leading-relaxed md:justify-start";
const ico = "mt-0.5 h-6 w-6 shrink-0 text-orange";

export default function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="bg-navy pt-14 pb-24 text-center text-white md:text-left">
      <div className="wrap grid justify-items-center gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:justify-items-start">
        <div>
          <img src={logo} alt="YUKINO" width="900" height="264" loading="lazy" className="mx-auto w-60 rounded-lg bg-white p-2 md:mx-0" />
          <p className="mt-4 text-base text-white/90">{site.tagline}</p>
          <p className={row}><MapPin className="mt-0.5 h-8 w-8 shrink-0 text-orange" aria-hidden="true" /><span className="text-white/90">{site.address || site.area}</span></p>
          <p className={row}><Phone className={ico} aria-hidden="true" /><span>{site.phone ? <><a href={`tel:${site.phone}`}>{showPhone(site.phone)}</a>{site.phone2 && <> | <a href={`tel:${site.phone2}`}>{showPhone(site.phone2)}</a></>}</> : "Phone number coming soon"}</span></p>
          {site.email && <p className={row}><Mail className={ico} aria-hidden="true" /><a href={`mailto:${site.email}`} className="break-all">{site.email}</a></p>}
          {site.website && <p className={row}><Globe className={ico} aria-hidden="true" /><span>{site.website}</span></p>}
          <p className={row}><FaWhatsapp className={ico} aria-hidden="true" />{wa ? <a href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a> : <span>WhatsApp number coming soon</span>}</p>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-xl font-semibold">{title}</h2>
            <ul className="mt-4 space-y-3 text-base text-white/85">{links.map(([to, l]) => <li key={to}><Link className="hover:text-orange" to={to}>{l}</Link></li>)}</ul>
            {title === "Policies" && (
              <div className="mt-8">
                <h2 className="text-xl font-semibold">Scan for location</h2>
                <img src={`${import.meta.env.BASE_URL}images/location-qr.png`} alt="QR code. Scan to open the YUKINO location." loading="lazy" onError={qrFallback} className="mx-auto mt-4 w-36 rounded-xl md:mx-0" />
              </div>
            )}
          </nav>
        ))}
      </div>
      <div className="wrap mt-6 flex flex-col gap-2 border-t border-white/15 pt-5 text-center text-sm text-white/80 md:flex-row md:justify-between md:text-left">
        <p>© 2026 YUKINO. All rights reserved.</p>
        <p>Designed &amp; Developed By <a className="font-semibold text-orange underline-offset-4 hover:underline" href="https://www.advertisingandbrandingmarketing.com/" target="_blank" rel="noopener">Advertising Branding &amp; Marketing</a></p>
      </div>
    </footer>
  );
}