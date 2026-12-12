import { eventSchema, type BundleEvent, type Discovery, type Offer,
  type Plan, type ShopId, type Workspace } from "./contracts";
import { makeDemo } from "./fixtures";

export function offersFor(w: Workspace, viewer: ShopId | "buyer") {
  return w.offers.map(({ floorCents, variableCostCents, ...offer }) =>
    offer.shopId === viewer ? { ...offer, floorCents, variableCostCents } : offer);
}

function meetsTerms(o: Offer, w: Workspace) {
  return o.priceCents >= o.floorCents && (o.shopId !== "florist" ||
    (o.variableCostCents !== null && o.priceCents - o.variableCostCents >= w.minContributionCents));
}

export function plan(w: Workspace, today: string): Plan {
  const b = w.brief;
  const base: Plan = { status: "edit", revision: w.revision, offerIds: [], previewOfferIds: [],
    subtotalCents: null, remainingCents: null, reasons: [], gap: null, allowanceCents: null };
  if (!b || !b.wantsCake || !b.wantsFlowers || b.area.trim().toLowerCase() !== "east austin"
      || b.fulfillment !== "pickup") {
    return { ...base, reasons: ["Confirm cake and flowers for pickup in East Austin."] };
  }
  const blocked = (gap: Plan["gap"], reason: string, other?: Offer): Plan => ({
    ...base, status: "blocked", gap, reasons: [reason], previewOfferIds: other ? [other.id] : [],
    allowanceCents: other && other.priceCents < b.budgetCents ? b.budgetCents - other.priceCents : null,
  });
  const days = (Date.parse(b.date) - Date.parse(today)) / 86400000;
  const fits = (o: Offer) => o.date === b.date && o.pickupTime === b.pickupTime &&
    o.pickupShopId === "bakery" && o.handoffConfirmed && days >= o.leadDays;
  const active = w.offers.filter(o => !w.excludedShopIds.includes(o.shopId));
  for (const shop of ["bakery", "florist"] as const) {
    const options = active.filter(o => o.shopId === shop);
    if (options.length && !options.some(fits)) {
      return blocked("pickup", options.every(o => days < o.leadDays)
        ? "The shops need more advance notice." : "No shared pickup and handoff at that time.");
    }
  }
  const possible = active.filter(o => fits(o) && o.available > 0);
  const eligible = possible.filter(o => meetsTerms(o, w));
  const cake = eligible.find(o => o.id === "cake12" && (o.serves ?? 0) >= b.guests);
  const flowers = eligible.filter(o => o.shopId === "florist")
    .sort((a, b) => Number(b.id === "garden") - Number(a.id === "garden"));
  if (!cake) return blocked("cake", "No eligible cake for this group.",
    flowers.slice().sort((a, b) => a.priceCents - b.priceCents)[0]);
  if (!flowers.length) return blocked("flowers", possible.some(o => o.shopId === "florist")
    ? "No bouquet fits the shop's terms." : "No bouquet is available for this request.", cake);

  for (const flower of flowers) {
    const total = cake.priceCents + flower.priceCents;
    if (!Number.isSafeInteger(total)) return { ...base, reasons: ["Check the item prices."] };
    if (total > b.budgetCents) continue;
    const requested = w.requestedRevision === w.revision;
    const approved = w.approvals.bakery === w.revision && w.approvals.florist === w.revision;
    return { ...base, status: !requested ? "proposed" : approved ? "ready" : "pending",
      offerIds: [cake.id, flower.id], subtotalCents: total, remainingCents: b.budgetCents - total,
      reasons: flower.id === "petite" ? ["Petite fits the budget and shop terms. Garden does not."] : [] };
  }
  return blocked("budget", "No eligible pair fits the budget.", cake);
}

export function discoveryFor(w: Workspace, today: string): Discovery | null {
  const { gap, allowanceCents } = plan(w, today);
  if (!w.brief || !allowanceCents || !gap || gap === "pickup") return null;
  const { date, pickupTime, guests } = w.brief;
  return { area: "East Austin", date, pickupTime, maxItemCents: allowanceCents,
    ...(gap === "cake" ? { category: "cake", guests } : { category: "flowers" }) };
}

export function transition(w: Workspace, input: BundleEvent, today: string,
  at = new Date().toISOString()): Workspace {
  const result = eventSchema.safeParse(input);
  if (!result.success || w.revision >= Number.MAX_SAFE_INTEGER) return w;
  const e = result.data;
  if (e.revision !== undefined && e.revision !== w.revision) return w;
  if (e.type === "reset") return { ...makeDemo(today), revision: w.revision + 1 };
  const next = { ...w };
  const current = plan(w, today);
  switch (e.type) {
    case "confirm":
      if (JSON.stringify(w.brief) === JSON.stringify(e.brief)) return w;
      next.brief = e.brief;
      break;
    case "setGoal":
      if (w.minContributionCents === e.minContributionCents) return w;
      next.minContributionCents = e.minContributionCents;
      break;
    case "updateOffer": {
      const offer = w.offers.find(o => o.id === e.offerId && o.shopId === e.shopId);
      if (!offer || !Object.entries(e.patch).some(([k, v]) =>
        v !== undefined && v !== offer[k as keyof Offer])) return w;
      if (Object.values(e.patch).some(value => value === undefined)) return w;
      next.offers = w.offers.map(o => o === offer ? { ...o, ...e.patch } : o);
      break;
    }
    case "request":
      if (current.status !== "proposed") return w;
      next.requestedRevision = w.revision;
      break;
    case "approve":
      if (current.status !== "pending" || w.approvals[e.shopId] === w.revision) return w;
      next.approvals = { ...w.approvals, [e.shopId]: w.revision };
      break;
    case "decline":
      if (current.status !== "pending") return w;
      next.excludedShopIds = [...w.excludedShopIds, e.shopId];
      break;
  }
  if (e.type !== "request" && e.type !== "approve") {
    next.revision++;
    next.requestedRevision = null;
    next.approvals = { bakery: null, florist: null };
  }
  const shopId = "shopId" in e ? e.shopId : e.type === "setGoal" ? "florist" : null;
  next.activity = [...w.activity, { at, revision: next.revision, event: e.type, shopId }].slice(-20);
  return next;
}
