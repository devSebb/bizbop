// Display-only shapes for the screens. These are not the shared business types.
// Contracts, prices and statuses come from src/lib (engine lane). One adapter maps the
// engine's Workspace and Plan into these views, so components never do arithmetic.

import type { ArtName } from "@/components/shared/illustrations";

export type Role = "buyer" | "bakery" | "florist";

export type ItemView = {
  id: string;
  art: ArtName;
  shop: string;
  name: string;
  price: string;
  quantity: string;
};

export type ProposalView = {
  items: ItemView[];
  total: string;
  budgetNote: string;
  pickup: {
    day: string;
    time: string;
    place: string;
    handoff: string;
  };
};

export type DecisionView = {
  shop: string;
  approved: boolean;
};

// A valid pair. proposed: not yet requested. pending: waiting on shops. ready: both approved.
export type ReviewView = {
  status: "proposed" | "pending" | "ready";
  proposal: ProposalView;
  changeNote: string | null;
  decisions: DecisionView[];
  budget: string;
};

// No valid pair. Never carries a bundle total.
export type GapView = {
  headline: string;
  reasons: string[];
  kept: ItemView | null;
  allowance: string | null;
  canResearch: boolean;
};

export type LeadView = {
  name: string;
  url: string;
  host: string;
  basis: string;
  excerpt: string | null;
  price: string | null;
  retrieved: string;
  conflict: boolean;
  reason: string;
};

export type ResearchView =
  | { state: "idle" }
  | { state: "loading" }
  | { state: "results"; leads: LeadView[]; note: string | null }
  | { state: "error"; message: string };

// Form state stays as text until the buyer confirms. The engine parses and validates it.
export type BriefFields = {
  guests: string;
  budget: string;
  date: string;
  pickupTime: string;
  area: string;
  // Null means the buyer's words did not say. It must be answered before confirming.
  wantsCake: boolean | null;
  wantsFlowers: boolean | null;
  // Empty means not chosen yet. Delivery is kept as asked and never turned into pickup.
  fulfillment: "pickup" | "delivery" | "";
};

export type ParseView = {
  available: boolean;
  state: "idle" | "loading" | "error";
  message: string | null;
  question: string | null;
};

export type ShopOfferView = {
  id: string;
  art: ArtName;
  name: string;
  price: string;
  minimum: string;
  units: string;
  // Current values as editable text for the shop's own terms.
  unitsValue: string;
  minimumValue: string;
  handoff: boolean;
};

export type ShopRequestView = {
  item: string;
  payout: string;
  minimum: string;
  pickup: string;
  source: string;
  partner: string;
  decided: boolean;
};

export type ShopView = {
  shop: string;
  place: string;
  headline: string;
  detail: string;
  responsibility: string;
  request: ShopRequestView | null;
  offers: ShopOfferView[];
};

export type OfferDraft = {
  units: string;
  minimum: string;
  handoff: boolean;
};
