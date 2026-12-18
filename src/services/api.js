// Thin client for Supabase's REST API. Uses the public anon key only; RLS does the protecting.
import { site, isDemo } from "../config/site.js";
import * as demo from "../data/content.js";
import { foodLabel } from "../utils/pricing.js";
import { whatsappLink } from "../utils/whatsapp.js";

const withFood = (food, text) => [food && `Food: ${foodLabel(food)}`, text].filter(Boolean).join(". ");


// Every enquiry and booking request is sent to YUKINO's WhatsApp (number comes from whatsappLink()).
// The customer's WhatsApp opens with the message ready; they only press Send.
const SEND_VIA_WHATSAPP = true;
const planName = (slug) => demo.roomTypes.find((r) => r.slug === slug)?.name || slug || "Not chosen";
const genderName = (g) => (g === "male" ? "Male" : g === "female" ? "Female" : g || "-");

function openWhatsApp(title, rows) {
  const base = whatsappLink();
  if (!base) throw new Error("WhatsApp number is not set yet");
  const text = [`*${title}*`, ...rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`)].join("\n");
  const url = `${base.split("?")[0]}?text=${encodeURIComponent(text)}`;
  const win = window.open(url, "_blank");
  if (!win) window.location.href = url; // pop-up blocked (some phones): open in the same tab
}

async function request(path, body) {
  const res = await fetch(`${site.supabaseUrl}/rest/v1/${path}`, {
    method: body ? "POST" : "GET",
    headers: { apikey: site.supabaseKey, Authorization: `Bearer ${site.supabaseKey}`, "Content-Type": "application/json" },
    body: body && JSON.stringify(body),
  });
  if (!res.ok) throw new Error((await res.json().catch(() => ({}))).message || `Request failed (${res.status})`);
  return res.json();
}

const rpc = (fn, args) => request(`rpc/${fn}`, args);

export async function getCatalog() {
  if (isDemo) return { roomTypes: demo.roomTypes, offers: demo.offers, deposit: null, charges: [] };
  const data = await rpc("public_catalog", { p_slug: site.propertySlug });
  if (!data) throw new Error("Property not found. Check VITE_PROPERTY_SLUG.");
  return data;
}

/** Returns a number of free beds, or null when there is no live inventory to ask. */
export async function getAvailability({ gender, sharing, checkIn, months }) {
  if (isDemo) return null;
  return rpc("available_beds", { p_slug: site.propertySlug, p_gender: gender, p_room_type: sharing, p_check_in: checkIn, p_months: months });
}

export async function submitEnquiry(v) {
  if (!isDemo) {
    try {
      await rpc("create_enquiry", { p_slug: site.propertySlug, p_name: v.name, p_phone: v.phone, p_email: v.email || null,
        p_sharing: v.sharing || null, p_gender: v.gender, p_check_in: v.checkIn || null, p_message: withFood(v.food, v.message) });
    } catch (e) { if (!SEND_VIA_WHATSAPP) throw e; }
  }
  if (SEND_VIA_WHATSAPP) {
    openWhatsApp("New enquiry - YUKINO website", [
      ["Name", v.name], ["Phone", v.phone], ["Email", v.email], ["Accommodation", genderName(v.gender)],
      ["Sharing", v.sharing && planName(v.sharing)], ["Food", v.food && foodLabel(v.food)],
      ["Check-in", v.checkIn], ["Message", v.message],
    ]);
    return { demo: false, whatsapp: true };
  }
  return { demo: isDemo };
}

export async function requestBooking(b) {
  let row = null;
  if (!isDemo) {
    try {
      row = await rpc("create_booking_request", { p_slug: site.propertySlug, p_gender: b.gender, p_room_type: b.sharing,
        p_check_in: b.checkIn, p_months: b.months, p_name: b.name, p_phone: b.phone, p_email: b.email,
        p_emergency: b.emergencyContact || null, p_notes: withFood(b.food, b.requirements) || null });
    } catch (e) { if (!SEND_VIA_WHATSAPP) throw e; }
  }
  if (SEND_VIA_WHATSAPP) {
    openWhatsApp("New booking request - YUKINO website", [
      ["Booking ID", row?.code], ["Name", b.name], ["Phone", b.phone], ["Email", b.email],
      ["Accommodation", genderName(b.gender)], ["Sharing", planName(b.sharing)], ["Food", b.food && foodLabel(b.food)],
      ["Duration", b.months && `${b.months} month${b.months > 1 ? "s" : ""}`], ["Check-in", b.checkIn],
      ["Emergency contact", b.emergencyContact], ["Requirements", b.requirements],
    ]);
    return { demo: false, whatsapp: true, code: row?.code ?? null, status: "whatsapp" };
  }
  return isDemo ? { demo: true, code: null, status: "not_sent" } : { demo: false, code: row.code, status: row.status };
}