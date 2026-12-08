export const formatINR = (n) => "₹" + Math.round(n).toLocaleString("en-IN");

/** Active, unexpired offer matching this duration and room type, or null. */
export function findOffer(offers, months, roomSlug, today = new Date().toISOString().slice(0, 10)) {
  return offers.find((o) =>
    o.active && o.months === months &&
    (!o.validUntil || o.validUntil >= today) &&
    (!o.roomTypes || o.roomTypes.includes(roomSlug))) ?? null;
}

/**
 * Display estimate. The database function quote_stay() is the authority for real bookings.
 * deposit === null means "not configured yet", which is different from zero.
 */
export function quote({ monthlyRent, months, offer = null, deposit = null, charges = [] }) {
  if (!(monthlyRent > 0)) throw new RangeError("monthlyRent must be positive");
  if (!Number.isInteger(months) || months < 1) throw new RangeError("months must be a positive integer");
  const regular = monthlyRent * months;
  const discountPercent = offer && offer.months === months ? offer.discountPercent : 0;
  const discount = Math.round((regular * discountPercent) / 100);
  const accommodation = regular - discount;
  const extra = charges.reduce((sum, c) => sum + c.amount, 0);
  return { monthlyRent, months, regular, discountPercent, discount, accommodation, deposit, charges,
    total: accommodation + (deposit ?? 0) + extra, depositPending: deposit === null };
}

export const foodOptions = [["without", "Without food"], ["with", "With food"]];
export const foodLabel = (v) => (v === "with" ? "With food" : v === "without" ? "Without food" : "");
/** Rent for a room type and food choice. Uses the rate card when the room has one, else the stored monthly rent. */
export function rentFor(room, food = "without") {
  const r = room?.rate;
  if (!r) return room?.monthlyRent ?? null;
  return food === "with" ? r.withFood : r.withoutFood;
}
export const rentUnit = (room) => (room?.perFlat ? "per flat" : "per person");