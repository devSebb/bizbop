// PRESENTATION-ONLY PREVIEW. Fixed display copy from docs/CONTRACT.md and docs/PRODUCT.md
// so the screens can be built before the engine exists. Nothing here is computed.
// J3 deletes this file and reads makeDemo, sampleBrief and plan from src/lib instead.

import type {
  BriefFields,
  GapView,
  ItemView,
  ParseView,
  ProposalView,
  ResearchView,
  ReviewView,
  Role,
  ShopView,
} from "@/components/view";

export const previewNotice =
  "Layout preview. Matching is not connected yet, so this shows the plan's reference request, not your details.";

export const previewLock = "Requests, approvals and term edits switch on when the matching engine is connected.";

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

export const parseOff: ParseView = { available: false, state: "idle", message: null, question: null };

const cake: ItemView = {
  id: "cake12",
  art: "cake",
  shop: "Pecan Porch Bakes",
  name: "Birthday cake serving 12",
  price: "$64",
  quantity: "1 cake",
};

const garden: ItemView = {
  id: "garden",
  art: "garden",
  shop: "Juniper Stem Studio",
  name: "Garden bouquet",
  price: "$32",
  quantity: "1 bouquet",
};

const petite: ItemView = {
  id: "petite",
  art: "petite",
  shop: "Juniper Stem Studio",
  name: "Petite bouquet",
  price: "$24",
  quantity: "1 bouquet",
};

const pickup: ProposalView["pickup"] = {
  day: "Saturday, December 19, 2026",
  time: "11:00 am",
  place: "Pecan Porch Bakes, East Austin",
  handoff: "Juniper Stem Studio brings the flowers to the bakery by 10:30 am.",
};

export const referenceReview: ReviewView = {
  status: "proposed",
  proposal: { items: [cake, garden], total: "$96 before tax", budgetNote: "$4 under budget", pickup },
  changeNote: null,
  decisions: [],
  budget: "100",
};

export const shops: Record<Exclude<Role, "buyer">, ShopView> = {
  bakery: {
    shop: "Pecan Porch Bakes",
    place: "East Austin",
    headline: "Waiting for the buyer",
    detail:
      "No request has been sent to this shop yet. When a buyer asks for the bundle, the proposal appears here for you to approve or decline.",
    responsibility: "Hold the cake and the wrapped flowers for one 11:00 am pickup at the bakery.",
    request: null,
    offers: [
      {
        id: "cake12",
        art: "cake",
        name: "Birthday cake serving 12",
        price: "$64",
        minimum: "$60",
        units: "2 available",
        unitsValue: "2",
        minimumValue: "60",
        handoff: true,
      },
    ],
  },
  florist: {
    shop: "Juniper Stem Studio",
    place: "East Austin",
    headline: "Waiting for the buyer",
    detail:
      "No request has been sent to this shop yet. When a buyer asks for the bundle, the proposal appears here for you to approve or decline.",
    responsibility: "Bring the wrapped flowers to Pecan Porch Bakes by 10:30 am.",
    request: null,
    offers: [
      {
        id: "garden",
        art: "garden",
        name: "Garden bouquet",
        price: "$32",
        minimum: "$28",
        units: "1 available",
        unitsValue: "1",
        minimumValue: "28",
        handoff: true,
      },
      {
        id: "petite",
        art: "petite",
        name: "Petite bouquet",
        price: "$24",
        minimum: "$22",
        units: "1 available",
        unitsValue: "1",
        minimumValue: "22",
        handoff: true,
      },
    ],
  },
};

// Gallery samples for /preview. Fixed fictional content used only to check layouts.
// The research leads below are invented placeholders, not real shops or search results.

export const galleryPending: ReviewView = {
  status: "pending",
  proposal: { items: [cake, petite], total: "$88 before tax", budgetNote: "$2 under budget", pickup },
  changeNote: "Petite bouquet replaces Garden. New total $88.",
  decisions: [
    { shop: "Pecan Porch Bakes", approved: true },
    { shop: "Juniper Stem Studio", approved: false },
  ],
  budget: "90",
};

export const galleryReady: ReviewView = {
  ...galleryPending,
  status: "ready",
  changeNote: null,
  decisions: [
    { shop: "Pecan Porch Bakes", approved: true },
    { shop: "Juniper Stem Studio", approved: true },
  ],
};

export const galleryGap: GapView = {
  headline: "Flowers are not available for this pickup",
  reasons: ["Juniper Stem Studio has no bouquets left for December 19."],
  kept: cake,
  allowance: "$26 left for flowers within your $90 budget",
  canResearch: true,
};

export const galleryResearch: ResearchView = {
  state: "results",
  leads: [
    {
      name: "Sample Florist (layout placeholder)",
      url: "https://example.com/wrapped-bouquet",
      host: "example.com",
      basis: "Read from the shop's page",
      excerpt: "Wrapped bouquets are available for in-store pickup only.",
      price: "$45",
      retrieved: "Dec 12, 2:05 pm CT",
      conflict: true,
      reason: "The page says store pickup only, which adds a second stop, and $45 is over the $26 left.",
    },
    {
      name: "Second Sample Florist (layout placeholder)",
      url: "https://example.org/posy",
      host: "example.org",
      basis: "Search result only, not verified",
      excerpt: null,
      price: null,
      retrieved: "Dec 12, 2:05 pm CT",
      conflict: false,
      reason: "Ask whether a small wrap under $26 could be brought to the bakery by 10:30 am on December 19.",
    },
  ],
};

export const galleryShopRequest: ShopView = {
  ...shops.florist,
  headline: "A buyer asked for your Petite bouquet",
  detail: "Review this version. Your approval only counts for these exact terms.",
  request: {
    item: "Petite bouquet",
    payout: "$24",
    minimum: "$22",
    pickup: "Saturday, December 19, 2026 at 11:00 am, at Pecan Porch Bakes",
    source: "Referred by Pecan Porch Bakes",
    partner: "Pecan Porch Bakes has approved this version.",
    decided: false,
  },
};
