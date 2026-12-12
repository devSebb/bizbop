// Fictional sample shops for the landing page. None of these are real businesses.
// The bakery and the florist have working sample accounts; the rest are listings only.

import type { ShopId } from "@/lib/contracts";
import { shops } from "@/lib/fixtures";

export type Business = {
  id: string;
  name: string;
  kind: string;
  blurb: string;
  // Set for the two shops that have a working sample account.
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
