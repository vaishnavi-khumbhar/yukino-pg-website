import { Link } from "react-router-dom";
import logo from "../../assets/logo.png";
import { site, isDemo, showPhone } from "../../config/site.js";
import { whatsappLink } from "../../utils/whatsapp.js";

const columns = [
  ["Stay", [["/rooms", "Accommodation"], ["/offers", "Offers"], ["/amenities", "Amenities"], ["/food", "Food and dining"], ["/water-treatment", "Water treatment"]]],
  ["YUKINO", [["/about", "About"], ["/gallery", "Gallery"], ["/location", "Location"], ["/faq", "FAQ"], ["/contact", "Contact"]]],
  ["Policies", [["/terms", "Terms and conditions"], ["/privacy", "Privacy policy"], ["/cancellation", "Cancellation and refunds"]]],
];

export default function Footer() {
  const wa = whatsappLink();
  return (
    <footer className="bg-navy pt-14 pb-24 text-center text-white md:text-left">
      <div className="wrap grid justify-items-center gap-10 md:grid-cols-[1.4fr_1fr_1fr_1fr] md:justify-items-start">
        <div>
          <img src={logo} alt="YUKINO" width="900" height="264" loading="lazy" className="mx-auto w-56 rounded-lg bg-white p-2 md:mx-0" />
          <p className="mt-4 text-sm text-white/80">{site.tagline}</p>
          <p className="mt-2 text-sm text-white/80">{site.address || site.area}</p>
          <p className="mt-3 text-sm">{site.phone ? <>Phone: <a href={`tel:${site.phone}`}>{showPhone(site.phone)}</a>{site.phone2 && <> | <a href={`tel:${site.phone2}`}>{showPhone(site.phone2)}</a></>}</> : "Phone number coming soon"}</p>
          {site.email && <p className="text-sm"><a href={`mailto:${site.email}`}>{site.email}</a></p>}
          {site.website && <p className="text-sm">{site.website}</p>}
          <p className="text-sm">{wa ? <a href={wa} target="_blank" rel="noreferrer">Chat on WhatsApp</a> : "WhatsApp number coming soon"}</p>
        </div>
        {columns.map(([title, links]) => (
          <nav key={title} aria-label={title}>
            <h2 className="text-lg">{title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-white/80">{links.map(([to, l]) => <li key={to}><Link className="hover:text-orange" to={to}>{l}</Link></li>)}</ul>
          </nav>
        ))}
      </div>
      {isDemo && <p className="wrap mt-10 text-center text-xs text-white/50 md:text-left">Demo mode: forms are not sent and live availability is off.</p>}
      <div className="wrap mt-4 flex flex-col gap-2 border-t border-white/15 pt-5 text-center text-xs text-white/70 md:flex-row md:justify-between md:text-left">
        <p>© 2026 YUKINO. All rights reserved.</p>
        <p>Designed &amp; Developed By <a className="font-semibold text-orange underline-offset-4 hover:underline" href="https://www.advertisingandbrandingmarketing.com/" target="_blank" rel="noopener">Advertising Branding &amp; Marketing</a></p>
      </div>
    </footer>
  );
}