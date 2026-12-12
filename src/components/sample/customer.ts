// Fictional sample content for the customer account page.
// Presentational only: nothing here is a live listing, a real order or a real shop.
// Money is integer cents, like the rest of the app.

export type Tone = "peach" | "sage" | "plum" | "pale" | "warm";

export type PlanStepState = "done" | "next" | "later";

export type PlanStep = {
  label: string;
  state: PlanStepState;
  note: string;
};

export type CelebrationPlan = {
  occasion: string;
  forWhom: string;
  guests: string;
  pickup: string;
  steps: PlanStep[];
};

export type AddOn = {
  id: string;
  item: string;
  detail: string;
  shop: string;
  shopKind: string;
  monogram: string;
  tone: Tone;
  priceCents: number;
};

export type PickupLine = {
  item: string;
  shop: string;
  priceCents: number;
};

export type PastPickup = {
  id: string;
  // ISO wall date, formatted for display by the component.
  date: string;
  occasion: string;
  lines: PickupLine[];
  status: string;
};

export type SavedShop = {
  id: string;
  name: string;
  where: string;
  monogram: string;
  tone: "peach" | "sage" | "plum";
  why: string;
};

export const celebration: CelebrationPlan = {
  occasion: "Lena's 30th birthday",
  forWhom: "For your sister Lena",
  guests: "12 guests",
  pickup: "Pickup in East Austin",
  steps: [
    { label: "Cake chosen", state: "done", note: "Birthday cake serving 12 from Pecan Porch Bakes" },
    { label: "Flowers from a neighbor", state: "next", note: "A florist a short walk from the bakery" },
    { label: "One pickup at the bakery", state: "later", note: "Everything ready together on the day" },
  ],
};

export const planStateLabel: Record<PlanStepState, { symbol: string; text: string }> = {
  done: { symbol: "✓", text: "Done" },
  next: { symbol: "→", text: "Next" },
  later: { symbol: "○", text: "Later" },
};

export const addOns: AddOn[] = [
  {
    id: "marigold-card",
    item: "Letterpress birthday card",
    detail: "Hand-set type on cotton paper, with a kraft envelope",
    shop: "Marigold Paper Co.",
    shopKind: "Cards and gift wrap",
    monogram: "MP",
    tone: "peach",
    priceCents: 600,
  },
  {
    id: "cedar-candle",
    item: "Fig and cedar soy candle",
    detail: "Poured in small batches, about 40 hours of burn",
    shop: "Cedar & Wick",
    shopKind: "Candles",
    monogram: "CW",
    tone: "plum",
    priceCents: 2200,
  },
  {
    id: "comet-balloons",
    item: "Gold number balloons, 3 and 0",
    detail: "Two 34-inch foil numbers, filled at pickup",
    shop: "Little Comet Balloons",
    shopKind: "Party supplies",
    monogram: "LC",
    tone: "sage",
    priceCents: 1400,
  },
  {
    id: "slow-tuesday-coffee",
    item: "Party coffee box for 12",
    detail: "Medium roast with cups, cream and sugar",
    shop: "Slow Tuesday Roasters",
    shopKind: "Coffee",
    monogram: "ST",
    tone: "warm",
    priceCents: 2800,
  },
  {
    id: "sunday-clay-plate",
    item: "Hand-thrown cake plate",
    detail: "Speckled glaze, 11 inches across",
    shop: "Sunday Clay Studio",
    shopKind: "Ceramics",
    monogram: "SC",
    tone: "pale",
    priceCents: 3800,
  },
  {
    id: "tin-kettle-quart",
    item: "Brown butter pecan ice cream",
    detail: "One quart, packed cold for the drive home",
    shop: "Tin Kettle Creamery",
    shopKind: "Ice cream",
    monogram: "TK",
    tone: "peach",
    priceCents: 1200,
  },
];

// Newest first.
export const pastPickups: PastPickup[] = [
  {
    id: "pickup-2026-11-14",
    date: "2026-11-14",
    occasion: "Thank-you flowers for a neighbor",
    lines: [{ item: "Garden bouquet", shop: "Juniper Stem Studio", priceCents: 3200 }],
    status: "Picked up · paid at the counter",
  },
  {
    id: "pickup-2026-10-03",
    date: "2026-10-03",
    occasion: "Dad's birthday dinner",
    lines: [
      { item: "Birthday cake serving 12", shop: "Pecan Porch Bakes", priceCents: 6400 },
      { item: "Petite bouquet", shop: "Juniper Stem Studio", priceCents: 2400 },
    ],
    status: "Picked up · paid at the counter",
  },
  {
    id: "pickup-2026-08-22",
    date: "2026-08-22",
    occasion: "Saturday brunch at home",
    lines: [{ item: "Half-dozen pecan sticky buns", shop: "Pecan Porch Bakes", priceCents: 1800 }],
    status: "Picked up · paid at the counter",
  },
  {
    id: "pickup-2026-05-09",
    date: "2026-05-09",
    occasion: "Mother's Day weekend",
    lines: [
      { item: "Petite bouquet", shop: "Juniper Stem Studio", priceCents: 2400 },
      { item: "Half-dozen pecan sticky buns", shop: "Pecan Porch Bakes", priceCents: 1800 },
    ],
    status: "Picked up · paid at the counter",
  },
];

export const savedShops: SavedShop[] = [
  {
    id: "pecan-porch",
    name: "Pecan Porch Bakes",
    where: "Bakery · East Cesar Chavez",
    monogram: "PP",
    tone: "peach",
    why: "Saved after the birthday cake for Dad's dinner in October.",
  },
  {
    id: "juniper-stem",
    name: "Juniper Stem Studio",
    where: "Florist · a short walk from the bakery",
    monogram: "JS",
    tone: "sage",
    why: "Saved because one stop covers cake and flowers.",
  },
  {
    id: "marigold-paper",
    name: "Marigold Paper Co.",
    where: "Cards and gift wrap · sample listing",
    monogram: "MP",
    tone: "plum",
    why: "Saved to add a card the next time it opens on BizBop.",
  },
];
