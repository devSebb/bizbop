import { expect, test } from "vitest";
import { businesses, shoppers } from "@/components/landing/showcase";
import { plan, transition } from "@/lib/bundle";
import { briefSchema } from "@/lib/contracts";
import { makeDemo, sampleBrief } from "@/lib/fixtures";

const today = "2026-12-29";
const base = sampleBrief(today);

const planFor = (id: string) => {
  const shopper = shoppers.find((candidate) => candidate.id === id);
  if (!shopper) throw new Error(`No sample shopper ${id}`);
  const brief = briefSchema.parse(shopper.brief(base));
  return plan(transition(makeDemo(today), { type: "confirm", brief }, today), today);
};

test("every sample shopper has a valid request and a unique id", () => {
  expect(new Set(shoppers.map((shopper) => shopper.id)).size).toBe(shoppers.length);
  for (const shopper of shoppers) expect(briefSchema.safeParse(shopper.brief(base)).success).toBe(true);
});

test("the sample shoppers reach the outcomes their cards describe", () => {
  expect(planFor("maya")).toMatchObject({ status: "proposed", offerIds: ["cake12", "garden"], subtotalCents: 9600 });
  expect(planFor("devon")).toMatchObject({ status: "proposed", offerIds: ["cake12", "petite"], remainingCents: 0 });
  expect(planFor("priya")).toMatchObject({ status: "blocked", gap: "budget", allowanceCents: 1100 });
  expect(planFor("theo")).toMatchObject({ status: "blocked", gap: "cake", previewOfferIds: ["petite"] });
});

test("a sample request sent to the shops waits on both approvals", () => {
  const confirmed = transition(makeDemo(today), { type: "confirm", brief: base }, today);
  const requested = transition(confirmed, { type: "request", revision: confirmed.revision }, today);
  expect(plan(requested, today).status).toBe("pending");
  expect(requested.approvals).toEqual({ bakery: null, florist: null });
});

test("exactly the bakery and the florist have a working shop view", () => {
  expect(businesses.filter((business) => business.shopId).map((business) => business.shopId)).toEqual(["bakery", "florist"]);
  expect(new Set(businesses.map((business) => business.id)).size).toBe(businesses.length);
});
