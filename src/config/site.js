const env = import.meta.env ?? {};

export const site = {
  name: "YUKINO™",
  tagline: "Comfort • Community • Care",
  area: "Hinjawadi Phase 1, Pune, Maharashtra",
  propertySlug: env.VITE_PROPERTY_SLUG || "yukino-hinjawadi",
  // 910000000000 is a deliberately non-working dummy. Set VITE_WHATSAPP_NUMBER in .env.
  whatsapp: (env.VITE_WHATSAPP_NUMBER || "910000000000").replace(/\D/g, ""),
  phone: env.VITE_PHONE_NUMBER || "",
  email: env.VITE_EMAIL || "",
  address: env.VITE_ADDRESS || "",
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