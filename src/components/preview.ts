// PRESENTATION-ONLY PREVIEW. Fixed display copy from docs/CONTRACT.md and docs/PRODUCT.md
// so the screens can be built before the engine exists. Nothing here is computed.
// J3 deletes this file and reads makeDemo, sampleBrief and plan from src/lib instead.

import type { BriefFields, ProposalView, Role, ShopView } from "@/components/view";

export const previewNotice =
  "Layout preview. Matching is not connected yet, so this shows the plan's reference request, not your details.";

export const storefront = {
  shop: "Pecan Porch Bakes",
  area: "East Austin",
  item: "Birthday cake for 12",
  price: "$64",
} as const;

export const exampleText =
  "Birthday for 12 in East Austin on December 19, 2026. Cake and a bouquet, up to $100 before tax. I can pick up at 11 am.";

export const exampleFields: BriefFields = {
  guests: "12",
  budget: "100",
  date: "2026-12-19",
  pickupTime: "11:00",
  area: "East Austin",
  wantsCake: true,
  wantsFlowers: true,
};

export const emptyFields: BriefFields = {
  guests: "",
  budget: "",
  date: "",
  pickupTime: "",
  area: "",
  wantsCake: true,
  wantsFlowers: true,
};

export const referenceProposal: ProposalView = {
  items: [
    {
      id: "cake12",
      art: "cake",
      shop: "Pecan Porch Bakes",
      name: "Birthday cake serving 12",
      price: "$64",
      quantity: "1 cake",
    },
    {
      id: "garden",
      art: "garden",
      shop: "Juniper Stem Studio",
      name: "Garden bouquet",
      price: "$32",
      quantity: "1 bouquet",
    },
  ],
  total: "$96 before tax",
  budgetNote: "$4 under budget",
  pickup: {
    day: "Saturday, December 19, 2026",
    time: "11:00 am",
    place: "Pecan Porch Bakes, East Austin",
    handoff: "Juniper Stem Studio brings the flowers to the bakery by 10:30 am.",
  },
};

export const shops: Record<Exclude<Role, "buyer">, ShopView> = {
  bakery: {
    shop: "Pecan Porch Bakes",
    place: "East Austin",
    responsibility: "Hold the cake and the wrapped flowers for one 11:00 am pickup at the bakery.",
    offers: [
      {
        id: "cake12",
        art: "cake",
        name: "Birthday cake serving 12",
        price: "$64",
        minimum: "$60",
        units: "2 available",
      },
    ],
  },
  florist: {
    shop: "Juniper Stem Studio",
    place: "East Austin",
    responsibility: "Bring the wrapped flowers to Pecan Porch Bakes by 10:30 am.",
    offers: [
      {
        id: "garden",
        art: "garden",
        name: "Garden bouquet",
        price: "$32",
        minimum: "$28",
        units: "1 available",
      },
      {
        id: "petite",
        art: "petite",
        name: "Petite bouquet",
        price: "$24",
        minimum: "$22",
        units: "1 available",
      },
    ],
  },
};
