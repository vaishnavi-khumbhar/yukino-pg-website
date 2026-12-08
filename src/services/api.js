// Thin client for Supabase's REST API. Uses the public anon key only; RLS does the protecting.
import { site, isDemo } from "../config/site.js";
import * as demo from "../data/content.js";
import { foodLabel } from "../utils/pricing.js";

const withFood = (food, text) => [food && `Food: ${foodLabel(food)}`, text].filter(Boolean).join(". ");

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
  if (isDemo) return { demo: true };
  await rpc("create_enquiry", { p_slug: site.propertySlug, p_name: v.name, p_phone: v.phone, p_email: v.email || null,
    p_sharing: v.sharing || null, p_gender: v.gender, p_check_in: v.checkIn || null, p_message: withFood(v.food, v.message) });
  return { demo: false };
}

export async function requestBooking(b) {
  if (isDemo) return { demo: true, code: null, status: "not_sent" };
  const row = await rpc("create_booking_request", { p_slug: site.propertySlug, p_gender: b.gender, p_room_type: b.sharing,
    p_check_in: b.checkIn, p_months: b.months, p_name: b.name, p_phone: b.phone, p_email: b.email,
    p_emergency: b.emergencyContact || null, p_notes: withFood(b.food, b.requirements) || null });
  return { demo: false, code: row.code, status: row.status };
}