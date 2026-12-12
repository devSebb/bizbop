// Display-only shapes for the screens. These are not the shared business types.
// Contracts, prices and statuses come from src/lib (engine lane). At J3 one adapter maps
// the engine's Workspace and Plan into these views, so components never do arithmetic.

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

// Form state stays as text until the buyer confirms. The engine parses and validates it.
export type BriefFields = {
  guests: string;
  budget: string;
  date: string;
  pickupTime: string;
  area: string;
  wantsCake: boolean;
  wantsFlowers: boolean;
};

export type ShopOfferView = {
  id: string;
  art: ArtName;
  name: string;
  price: string;
  minimum: string;
  units: string;
};

export type ShopView = {
  shop: string;
  place: string;
  responsibility: string;
  offers: ShopOfferView[];
};
