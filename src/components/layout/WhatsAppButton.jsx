import { useLocation } from "react-router-dom";
import { MessageSquareText } from "lucide-react";
import { FaWhatsapp } from "react-icons/fa";
import { openEnquiry } from "../../utils/enquiryPopup.js";
import { whatsappLink } from "../../utils/whatsapp.js";

export default function WhatsAppButton() {
  const wa = whatsappLink();
  const { pathname } = useLocation();
  if (pathname.startsWith("/booking") || pathname === "/contact") return null;
  return (
    <div className="no-print fixed right-3 bottom-4 z-30 flex items-center gap-3">
      <button type="button" onClick={openEnquiry} className="slide-in flex h-12 items-center gap-2 rounded-full border-b-4 border-orange bg-navy px-5 text-sm font-semibold text-white shadow-xl">
        <MessageSquareText size={18} aria-hidden="true" />Enquire now
      </button>
      {wa && <a href={wa} target="_blank" rel="noreferrer" aria-label="Chat on WhatsApp" className="pulse-ring grid size-14 place-items-center rounded-full bg-[#25d366] text-white shadow-xl"><FaWhatsapp size={32} aria-hidden="true" /></a>}
    </div>
  );
}
