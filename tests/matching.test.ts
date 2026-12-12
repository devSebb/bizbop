import { expect, test } from "vitest";
import { plan, transition, discoveryFor } from "@/lib/bundle";
import type { Workspace, ShopId, OfferId, Offer } from "@/lib/contracts";
import { makeDemo, sampleBrief } from "@/lib/fixtures";

const today = "2026-12-12";
const sample = sampleBrief(today);
const confirm = (w = makeDemo(today), budgetCents = sample.budgetCents) =>
  transition(w, { type: "confirm", brief: { ...sample, budgetCents } }, today);
const request = (w: Workspace) => transition(w, { type: "request", revision: w.revision }, today);
const approve = (w: Workspace, shopId: ShopId, revision = w.revision) =>
  transition(w, { type: "approve", revision, shopId }, today);
const ready = () => approve(approve(request(confirm()), "bakery"), "florist");
const change = (w: Workspace, offerId: OfferId,
  patch: Partial<Pick<Offer, "available" | "floorCents" | "handoffConfirmed">>) =>
  transition(w, { type: "updateOffer", shopId: offerId === "cake12" ? "bakery" : "florist",
    offerId, patch, revision: w.revision }, today);

test("B01: $96 for 12 with one bakery pickup, before request", () => {
  const w = confirm();
  expect(plan(w, today)).toMatchObject({ status: "proposed", offerIds: ["cake12", "garden"],
    subtotalCents: 9600, remainingCents: 400, gap: null, allowanceCents: null });
  expect(w.approvals).toEqual({ bakery: null, florist: null });
  for (const item of w.offers) expect(item).toMatchObject({
    pickupShopId: "bakery", pickupTime: "11:00", handoffConfirmed: true,
  });
  expect(approve(w, "bakery")).toBe(w);
  expect(discoveryFor(w, today)).toBeNull();
});

test("B02: only distinct approvals count and neither reserves inventory", () => {
  const w = request(confirm());
  const first = approve(w, "bakery");
  expect(approve(first, "bakery")).toBe(first);
  expect(plan(first, today).status).toBe("pending");
  const both = approve(first, "florist");
  expect(plan(both, today).status).toBe("ready");
  expect(both.offers).toEqual(makeDemo(today).offers);
  expect(both.activity.map(a => a.event)).toEqual(["confirm", "request", "approve", "approve"]);
});

test("B03: lowering the cap to $90 requires a new request and two fresh approvals for $88", () => {
  const prior = ready();
  const next = confirm(prior, 9000);
  expect(next).toMatchObject({ revision: prior.revision + 1, requestedRevision: null,
    approvals: { bakery: null, florist: null } });
  expect(plan(next, today)).toMatchObject({ status: "proposed", offerIds: ["cake12", "petite"],
    subtotalCents: 8800, remainingCents: 200 });
  const pending = request(next);
  expect(approve(pending, "florist", prior.revision)).toBe(pending);
  expect(plan(approve(approve(pending, "florist"), "bakery"), today).status).toBe("ready");
});

test("B04: exact cap works, one cent under blocks with no partial quote", () => {
  const exact = confirm(makeDemo(today), 8800);
  expect(plan(exact, today)).toMatchObject({ subtotalCents: 8800, remainingCents: 0 });
  const short = confirm(exact, 8799);
  expect(plan(short, today)).toMatchObject({ status: "blocked", gap: "budget",
    offerIds: [], subtotalCents: null, remainingCents: null, allowanceCents: 2399 });
  expect(request(short)).toBe(short);
  expect(short.offers).toEqual(makeDemo(today).offers);
});

test("B06: no bouquets leaves a cake preview and $36 for research only", () => {
  const small = change(confirm(), "garden", { available: 0 });
  expect(plan(small, today)).toMatchObject({ subtotalCents: 8800, offerIds: ["cake12", "petite"] });
  const gap = change(small, "petite", { available: 0 });
  expect(plan(gap, today)).toMatchObject({ status: "blocked", gap: "flowers",
    previewOfferIds: ["cake12"], offerIds: [], subtotalCents: null, remainingCents: null,
    allowanceCents: 3600 });
  expect(discoveryFor(gap, today)).toEqual({ category: "flowers", area: "East Austin",
    date: "2026-12-19", pickupTime: "11:00", maxItemCents: 3600 });
  expect(request(gap)).toBe(gap);
  expect(approve(gap, "florist")).toBe(gap);
  expect(discoveryFor(confirm(gap, 6400), today)).toBeNull();
  expect(discoveryFor(change(gap, "cake12", { available: 0 }), today)).toBeNull();
});
