// Fictional sample shoppers and shops for showing the whole app. None of these are real
// people, businesses or accounts. Every price and outcome still comes from the engine:
// a sample shopper only changes the request that gets filled in.

import type { Brief, ShopId } from "@/lib/contracts";
import { shops } from "@/lib/fixtures";

export type Shopper = {
  id: string;
  name: string;
  initials: string;
  story: string;
  // What this request shows once it is confirmed.
  outcome: string;
  brief: (base: Brief) => Brief;
};

export const shoppers: Shopper[] = [
  {
    id: "maya",
    name: "Maya Okafor",
    initials: "MO",
    story: "Her sister turns thirty and the whole family is coming over.",
    outcome: "Cake and the full bouquet fit the budget",
    brief: (base) => ({ ...base, guests: 12, budgetCents: 10000 }),
  },
  {
    id: "devon",
    name: "Devon Reyes",
    initials: "DR",
    story: "A porch party for a roommate, on a tighter budget.",
    outcome: "A smaller bouquet lands exactly on budget",
    brief: (base) => ({ ...base, guests: 10, budgetCents: 8800 }),
  },
  {
    id: "priya",
    name: "Priya Shah",
    initials: "PS",
    story: "Wants cake and flowers for her dad without overspending.",
    outcome: "Nothing fits, so BizBop says why and looks further",
    brief: (base) => ({ ...base, guests: 12, budgetCents: 7500 }),
  },
  {
    id: "theo",
    name: "Theo Lindqvist",
    initials: "TL",
    story: "Planning a big backyard birthday for the whole team.",
    outcome: "The cake is too small for this group",
    brief: (base) => ({ ...base, guests: 20, budgetCents: 12000 }),
  },
];

export type Business = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  // Set for the two shops that have a working shop view.
  shopId: ShopId | null;
};

export const businesses: Business[] = [
  {
    id: "bakery",
    name: shops.bakery,
    kind: "Bakery",
    blurb: "Birthday cakes baked to order, with pickup at the counter.",
    shopId: "bakery",
  },
  {
    id: "florist",
    name: shops.florist,
    kind: "Florist",
    blurb: "Hand-tied bouquets, walked over to the bakery before pickup.",
    shopId: "florist",
  },
  {
    id: "paper",
    name: "Marigold Paper Co.",
    kind: "Cards and gift wrap",
    blurb: "Letterpress cards and wrapping for the last-minute gift.",
    shopId: null,
  },
  {
    id: "candles",
    name: "Cedar & Wick",
    kind: "Candles",
    blurb: "Small-batch candles poured two blocks from the bakery.",
    shopId: null,
  },
  {
    id: "balloons",
    name: "Little Comet Balloons",
    kind: "Party supplies",
    blurb: "Balloon bundles and banners, ready the same morning.",
    shopId: null,
  },
  {
    id: "coffee",
    name: "Slow Tuesday Roasters",
    kind: "Coffee",
    blurb: "Fresh-roasted beans and cold brew for the party table.",
    shopId: null,
  },
  {
    id: "ceramics",
    name: "Sunday Clay Studio",
    kind: "Ceramics",
    blurb: "Hand-thrown vases and cake stands made for gifting.",
    shopId: null,
  },
  {
    id: "creamery",
    name: "Tin Kettle Creamery",
    kind: "Ice cream",
    blurb: "Pints in rotating flavors to go alongside the cake.",
    shopId: null,
  },
];
