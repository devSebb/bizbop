import { describe, expect, it } from "vitest";
import { guideView, onBuyerScreen } from "@/components/guide";
import { transition } from "@/lib/bundle";
import { makeDemo, sampleBrief } from "@/lib/fixtures";

const today = "2026-12-12";
const fresh = () => makeDemo(today);
const states = (view: ReturnType<typeof guideView>) => view.steps.map((step) => step.state);
const hrefs = (view: ReturnType<typeof guideView>) => view.links.map((link) => link.href);

function proposed(budgetCents = sampleBrief(today).budgetCents) {
  return transition(fresh(), { type: "confirm", brief: { ...sampleBrief(today), budgetCents } }, today);
}

function pending() {
  const w = proposed();
  return transition(w, { type: "request", revision: w.revision }, today);
}

describe("walkthrough guide", () => {
  it("G01 before any request the customer starts and the shops are sent to the customer", () => {
    const buyer = guideView(fresh(), today, "buyer");
    expect(buyer.tone).toBe("act");
    expect(states(buyer)).toEqual(["now", "later", "later"]);
    expect(buyer.links).toEqual([]);
    for (const shop of ["bakery", "florist"] as const) {
      const view = guideView(fresh(), today, shop);
      expect(view.tone).toBe("wait");
      expect(hrefs(view)).toEqual(["/buyer"]);
    }
  });

  it("G02 a matched bundle is the customer's move, not the shops'", () => {
    const w = proposed();
    expect(guideView(w, today, "buyer")).toMatchObject({ tone: "act", title: "Your turn" });
    expect(guideView(w, today, "bakery")).toMatchObject({ tone: "wait" });
    expect(hrefs(guideView(w, today, "florist"))).toEqual(["/buyer"]);
  });

  it("G03 a requested bundle sends the customer to exactly the shops that have not answered", () => {
    const w = pending();
    const buyer = guideView(w, today, "buyer");
    expect(states(buyer)).toEqual(["done", "now", "later"]);
    expect(hrefs(buyer)).toEqual(["/bakery", "/florist"]);
    expect(guideView(w, today, "bakery")).toMatchObject({ tone: "act", links: [] });

    const one = transition(w, { type: "approve", shopId: "bakery", revision: w.revision }, today);
    expect(hrefs(guideView(one, today, "buyer"))).toEqual(["/florist"]);
    expect(guideView(one, today, "bakery").tone).toBe("wait");
    expect(hrefs(guideView(one, today, "bakery"))).toEqual(["/florist"]);
    expect(guideView(one, today, "florist").tone).toBe("act");
  });

  it("G04 both approvals finish every step for every account and claim no sale", () => {
    let w = pending();
    w = transition(w, { type: "approve", shopId: "bakery", revision: w.revision }, today);
    w = transition(w, { type: "approve", shopId: "florist", revision: w.revision }, today);
    for (const viewer of ["buyer", "bakery", "florist"] as const) {
      const view = guideView(w, today, viewer);
      expect(view.tone).toBe("done");
      expect(states(view)).toEqual(["done", "done", "done"]);
      expect(view.text).toContain("nothing was ordered, charged or reserved");
      expect(view.text).not.toMatch(/picks up|will be/);
    }
  });

  it("G05 a decline stops the walkthrough and points to the reset", () => {
    const w = pending();
    const declined = transition(w, { type: "decline", shopId: "florist", revision: w.revision }, today);
    expect(guideView(declined, today, "florist")).toMatchObject({ tone: "stuck", title: "You declined this request" });
    for (const viewer of ["buyer", "bakery"] as const) {
      const view = guideView(declined, today, viewer);
      expect(view.tone).toBe("stuck");
      expect(view.title).toContain("Juniper Stem Studio declined");
      expect(view.text).toContain("Reset sample data");
    }
  });

  it("G06 a request below the florist's goal is the florist's move and a dead end for the others", () => {
    const small = proposed(8800);
    const raised = transition(small, { type: "setGoal", minContributionCents: 1100, revision: small.revision }, today);
    expect(guideView(raised, today, "florist")).toMatchObject({ tone: "act", title: "Your turn" });
    expect(guideView(raised, today, "buyer").tone).toBe("stuck");
    expect(hrefs(guideView(raised, today, "bakery"))).toEqual(["/buyer"]);
  });

  it("G08 a budget too low for any bouquet is not blamed on the florist's goal", () => {
    const low = proposed(8000);
    const florist = guideView(low, today, "florist");
    expect(florist.tone).toBe("stuck");
    expect(hrefs(florist)).toEqual(["/buyer"]);
  });

  it("G09 on a screen without the usual button, the customer is told what that screen needs", () => {
    const w = pending();
    const base = guideView(w, today, "buyer");
    const editing = onBuyerScreen(base, "form", { hasRequest: true, budgetEdited: false });
    expect(editing).toMatchObject({ title: "Editing your details", links: [] });
    const budget = onBuyerScreen(base, "review", { hasRequest: true, budgetEdited: true });
    expect(budget).toMatchObject({ title: "Finish your budget change", links: [] });
    expect(onBuyerScreen(base, "review", { hasRequest: true, budgetEdited: false })).toBe(base);
    expect(onBuyerScreen(guideView(fresh(), today, "buyer"), "form", { hasRequest: false, budgetEdited: false }).title).toBe("Start here");
  });

  it("G07 the guide never carries a shop's private terms", () => {
    const text = JSON.stringify(["buyer", "bakery", "florist"].map((viewer) => guideView(pending(), today, viewer as "buyer")));
    for (const secret of ["$60", "$28", "$22", "$19", "$14", "$13", "$10"]) expect(text).not.toContain(secret);
  });
});
