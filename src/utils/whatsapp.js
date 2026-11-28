import { site } from "../config/site.js";

/** Returns null until a real number is configured. */
export function whatsappLink(message = "Hello YUKINO, I would like to know about room availability.") {
  return site.whatsapp ? `https://wa.me/${site.whatsapp}?text=${encodeURIComponent(message)}` : null;
}
