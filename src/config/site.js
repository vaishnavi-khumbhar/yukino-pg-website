const env = import.meta.env ?? {};

export const site = {
  name: "YUKINO™",
  tagline: "Comfort • Community • Care",
  area: "Hinjawadi, Pune, Maharashtra",
  propertySlug: env.VITE_PROPERTY_SLUG || "yukino-hinjawadi",
  // Contact details are from the client's poster. Override any of them with VITE_* variables.
  // WhatsApp uses the first poster number. Change VITE_WHATSAPP_NUMBER if the WhatsApp line is different.
  whatsapp: (env.VITE_WHATSAPP_NUMBER || "919823055115").replace(/\D/g, ""),
  phone: env.VITE_PHONE_NUMBER || "+919823055115",
  phone2: env.VITE_PHONE_NUMBER_2 || "+919923055115",
  email: env.VITE_EMAIL || "yukinosupport88@gmail.com",
  website: env.VITE_WEBSITE || "www.yukino.in",
  address: env.VITE_ADDRESS || "Near Wipro Circle, Bodake Wadi, Maan, Hinjawadi, Pune",
  mapsEmbed: env.VITE_MAPS_EMBED_URL || "",
  supabaseUrl: env.VITE_SUPABASE_URL || "",
  supabaseKey: env.VITE_SUPABASE_ANON_KEY || "",
};

// Enquiry popup appears this long after every page load or refresh. Default 5 seconds.
// Change it with VITE_POPUP_DELAY_SECONDS in .env (restart the dev server after).
export const POPUP_DELAY_MS = (Number(env.VITE_POPUP_DELAY_SECONDS) || 5) * 1000;

// "/" locally, "/yukino-pg-website/" on GitHub Pages (set by vite.config.js).
export const BASE = env.BASE_URL || "/";

export const isDemo = !(site.supabaseUrl && site.supabaseKey);

/** "+919823055115" -> "98230 55115" for display. */
export const showPhone = (p) => { const d = String(p || "").replace(/\D/g, "").slice(-10); return d ? `${d.slice(0, 5)} ${d.slice(5)}` : ""; };