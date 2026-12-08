import test from "node:test";
import assert from "node:assert/strict";
import { quote, findOffer } from "../src/utils/pricing.js";
import { offers } from "../src/data/content.js";

test("3-month example from the brief", () => {
  const q = quote({ monthlyRent: 12000, months: 3, offer: findOffer(offers, 3, "single") });
  assert.deepEqual([q.regular, q.discount, q.accommodation], [36000, 7200, 28800]);
});
test("6-month example from the brief", () => {
  const q = quote({ monthlyRent: 12000, months: 6, offer: findOffer(offers, 6, "single") });
  assert.deepEqual([q.regular, q.discount, q.accommodation], [72000, 21600, 50400]);
});
test("follows the room's own rent", () => {
  assert.equal(quote({ monthlyRent: 15000, months: 3, offer: offers[0] }).accommodation, 36000);
});
test("deposit and charges are never discounted", () => {
  const q = quote({ monthlyRent: 12000, months: 3, offer: offers[0], deposit: 10000, charges: [{ label: "x", amount: 500 }] });
  assert.equal(q.total, 28800 + 10500);
});
test("monthly, inactive, expired and restricted offers give no discount", () => {
  assert.equal(findOffer(offers, 1, "single"), null);
  assert.equal(findOffer([{ ...offers[0], active: false }], 3, "single"), null);
  assert.equal(findOffer([{ ...offers[0], validUntil: "2026-01-01" }], 3, "single", "2026-11-27"), null);
  assert.equal(findOffer([{ ...offers[0], roomTypes: ["double"] }], 3, "single"), null);
});
test("rejects a missing rent", () => assert.throws(() => quote({ monthlyRent: null, months: 3 })));

test("rentFor picks the rate card price for the food choice", async () => {
  const { rentFor, foodLabel } = await import("../src/utils/pricing.js");
  const room = { rate: { withoutFood: 4500, withFood: 7000 }, monthlyRent: 4500 };
  assert.equal(rentFor(room, "without"), 4500);
  assert.equal(rentFor(room, "with"), 7000);
  assert.equal(rentFor({ monthlyRent: 9000 }, "with"), 9000);
  assert.equal(rentFor({}, "with"), null);
  assert.equal(foodLabel("with"), "With food");
});