// Fictional sample content for the shop owner pages.
// Presentational only: nothing here is a live order, a real customer or a real shop.
// Money is integer cents, like the rest of the app. Dates are ISO wall dates, times are 24-hour "HH:MM".

import type { ShopId } from "@/lib/contracts";

export type Tone = "peach" | "sage" | "plum";

export type Kpi = {
  id: string;
  // A count, or money in integer cents.
  value: number;
  unit: "count" | "cents";
  label: string;
  note: string;
  tone: Tone;
};

export type PickupStatus = "approved" | "partner";

export type UpcomingPickup = {
  id: string;
  date: string;
  time: string;
  items: string;
  customer: string;
  payoutCents: number;
  status: PickupStatus;
};

export type SharedOrder = {
  id: string;
  date: string;
  customer: string;
  items: string;
  // Customer price for the whole bundle. Only shown on the bakery page.
  bundleCents: number | null;
  payoutCents: number;
  status: string;
};

export type ProfileFact = {
  label: string;
  value: string;
};

export type ShopProfile = {
  owner: string;
  monogram: string;
  tone: Tone;
  role: string;
  about: string;
  facts: ProfileFact[];
};

export type PartnerStatus = "active" | "invited";

export type PartnerShop = {
  id: string;
  name: string;
  kind: string;
  monogram: string;
  tone: Tone;
  status: PartnerStatus;
};

export type CustomerQuote = {
  id: string;
  text: string;
  name: string;
  order: string;
};

export type ShopSample = {
  name: string;
  stats: Kpi[];
  // How the pickup works for this shop, shown on each upcoming row.
  pickupWhere: string;
  upcoming: UpcomingPickup[];
  // Newest first.
  orders: SharedOrder[];
  profile: ShopProfile;
  partners: PartnerShop[];
  quotes: CustomerQuote[];
};

export const sampleLabel = "Sample data";

export const pickupStatusLabel: Record<PickupStatus, { symbol: string; text: string }> = {
  approved: { symbol: "✓", text: "Approved by both shops" },
  partner: { symbol: "○", text: "Waiting on your partner" },
};

export const partnerStatusLabel: Record<PartnerStatus, { symbol: string; text: string }> = {
  active: { symbol: "✓", text: "Active partner" },
  invited: { symbol: "○", text: "Sample listing · invited" },
};

const pickedUp = "Picked up · paid at the counter";

export const shopSamples: Record<ShopId, ShopSample> = {
  bakery: {
    name: "Pecan Porch Bakes",
    stats: [
      {
        id: "shared",
        value: 14,
        unit: "count",
        label: "Shared orders",
        note: "Requests that included a Pecan Porch cake",
        tone: "sage",
      },
      {
        id: "approved",
        value: 11,
        unit: "count",
        label: "Approved by both shops",
        note: "3 passed on, all inside your lead time",
        tone: "peach",
      },
      {
        id: "bundle",
        value: 9100,
        unit: "cents",
        label: "Average bundle",
        note: "Cake plus a bouquet, at the customer price",
        tone: "sage",
      },
      {
        id: "new",
        value: 6,
        unit: "count",
        label: "New customers through neighbors",
        note: "Their first order came through Juniper Stem",
        tone: "plum",
      },
    ],
    pickupWhere: "pickup at your counter",
    upcoming: [
      {
        id: "up-2026-12-17",
        date: "2026-12-17",
        time: "10:30",
        items: "Birthday cake serving 12 + Garden bouquet",
        customer: "Noor H.",
        payoutCents: 6400,
        status: "approved",
      },
      {
        id: "up-2026-12-18",
        date: "2026-12-18",
        time: "13:00",
        items: "Birthday cake serving 12 + Petite bouquet",
        customer: "Grace P.",
        payoutCents: 6400,
        status: "approved",
      },
      {
        id: "up-2026-12-23",
        date: "2026-12-23",
        time: "11:30",
        items: "Birthday cake serving 12 + Garden bouquet",
        customer: "Luis C.",
        payoutCents: 6400,
        status: "partner",
      },
    ],
    orders: [
      {
        id: "order-2026-11-28",
        date: "2026-11-28",
        customer: "Dana R.",
        items: "Birthday cake serving 12 + Garden bouquet",
        bundleCents: 9600,
        payoutCents: 6400,
        status: pickedUp,
      },
      {
        id: "order-2026-11-27",
        date: "2026-11-27",
        customer: "Marcus T.",
        items: "Birthday cake serving 12 + Petite bouquet",
        bundleCents: 8800,
        payoutCents: 6400,
        status: pickedUp,
      },
      {
        id: "order-2026-11-21",
        date: "2026-11-21",
        customer: "Priya S.",
        items: "Birthday cake serving 12 + Garden bouquet",
        bundleCents: 9600,
        payoutCents: 6400,
        status: pickedUp,
      },
      {
        id: "order-2026-11-19",
        date: "2026-11-19",
        customer: "Jordan K.",
        items: "Birthday cake serving 12 + Garden bouquet",
        bundleCents: 9600,
        payoutCents: 6400,
        status: pickedUp,
      },
      {
        id: "order-2026-11-14",
        date: "2026-11-14",
        customer: "Elena M.",
        items: "Birthday cake serving 12 + Petite bouquet",
        bundleCents: 8800,
        payoutCents: 6400,
        status: pickedUp,
      },
    ],
    profile: {
      owner: "Rosa Delgado",
      monogram: "RD",
      tone: "peach",
      role: "Owner and head baker",
      about:
        "Pecan Porch Bakes is a small neighborhood bakery with a porch-sized counter and a short, seasonal menu. Rosa bakes every birthday cake to order and finishes the decoration by hand on the morning of pickup.",
      facts: [
        { label: "Where", value: "East Cesar Chavez, East Austin" },
        { label: "Hours", value: "Tue–Sat, 8 am–4 pm" },
        { label: "Known for", value: "Brown butter birthday cakes and pecan sticky buns" },
        { label: "Pickup", value: "Customers pick up at the counter" },
        { label: "Contact", value: "hello@pecanporchbakes.example" },
      ],
    },
    partners: [
      { id: "juniper-stem", name: "Juniper Stem Studio", kind: "Florist", monogram: "JS", tone: "sage", status: "active" },
      {
        id: "marigold-paper",
        name: "Marigold Paper Co.",
        kind: "Cards and gift wrap",
        monogram: "MP",
        tone: "peach",
        status: "invited",
      },
      { id: "cedar-wick", name: "Cedar & Wick", kind: "Candles", monogram: "CW", tone: "plum", status: "invited" },
    ],
    quotes: [
      {
        id: "quote-dana",
        text: "The cake and the flowers were waiting together at the counter. One stop, and my mom thought I had planned it for weeks.",
        name: "Dana R.",
        order: "Birthday cake and Garden bouquet",
      },
      {
        id: "quote-marcus",
        text: "The brown butter cake was gone in ten minutes, and the little bouquet was a sweet extra I didn’t know I needed.",
        name: "Marcus T.",
        order: "Birthday cake and Petite bouquet",
      },
    ],
  },

  florist: {
    name: "Juniper Stem Studio",
    stats: [
      {
        id: "referrals",
        value: 11,
        unit: "count",
        label: "Referrals from partner shops",
        note: "All from Pecan Porch Bakes so far",
        tone: "sage",
      },
      {
        id: "approved",
        value: 9,
        unit: "count",
        label: "Approved",
        note: "2 passed on, both inside your lead time",
        tone: "peach",
      },
      {
        id: "kept",
        value: 1200,
        unit: "cents",
        label: "Average kept per bouquet",
        note: "After stems, wrap and the walk over",
        tone: "sage",
      },
      {
        id: "sold",
        value: 9,
        unit: "count",
        label: "Bouquets sold through neighbors",
        note: "Picked up with a cake at the bakery counter",
        tone: "plum",
      },
    ],
    pickupWhere: "walk the bouquet to Pecan Porch Bakes first",
    upcoming: [
      {
        id: "up-2026-12-17",
        date: "2026-12-17",
        time: "10:30",
        items: "Garden bouquet with a birthday cake",
        customer: "Noor H.",
        payoutCents: 3200,
        status: "approved",
      },
      {
        id: "up-2026-12-18",
        date: "2026-12-18",
        time: "13:00",
        items: "Petite bouquet with a birthday cake",
        customer: "Grace P.",
        payoutCents: 2400,
        status: "approved",
      },
      {
        id: "up-2026-12-26",
        date: "2026-12-26",
        time: "10:00",
        items: "Garden bouquet with a birthday cake",
        customer: "Ava L.",
        payoutCents: 3200,
        status: "partner",
      },
    ],
    orders: [
      {
        id: "order-2026-11-28",
        date: "2026-11-28",
        customer: "Dana R.",
        items: "Garden bouquet with a birthday cake",
        bundleCents: null,
        payoutCents: 3200,
        status: pickedUp,
      },
      {
        id: "order-2026-11-27",
        date: "2026-11-27",
        customer: "Marcus T.",
        items: "Petite bouquet with a birthday cake",
        bundleCents: null,
        payoutCents: 2400,
        status: pickedUp,
      },
      {
        id: "order-2026-11-21",
        date: "2026-11-21",
        customer: "Priya S.",
        items: "Garden bouquet with a birthday cake",
        bundleCents: null,
        payoutCents: 3200,
        status: pickedUp,
      },
      {
        id: "order-2026-11-19",
        date: "2026-11-19",
        customer: "Jordan K.",
        items: "Garden bouquet with a birthday cake",
        bundleCents: null,
        payoutCents: 3200,
        status: pickedUp,
      },
      {
        id: "order-2026-11-14",
        date: "2026-11-14",
        customer: "Elena M.",
        items: "Petite bouquet with a birthday cake",
        bundleCents: null,
        payoutCents: 2400,
        status: pickedUp,
      },
    ],
    profile: {
      owner: "Theo Nguyen",
      monogram: "TN",
      tone: "sage",
      role: "Owner and florist",
      about:
        "Juniper Stem Studio makes loose, garden-style bouquets from seasonal stems. Theo wraps each order in paper and twine and walks it over to the partner shop before the customer arrives.",
      facts: [
        { label: "Where", value: "East Austin, a short walk from Pecan Porch Bakes" },
        { label: "Hours", value: "Wed–Sun, 9 am–3 pm" },
        { label: "Known for", value: "Garden bouquets with seasonal Texas stems" },
        { label: "Handoff", value: "Walks bouquets to partner shops before pickup" },
        { label: "Contact", value: "theo@juniperstem.example" },
      ],
    },
    partners: [
      { id: "pecan-porch", name: "Pecan Porch Bakes", kind: "Bakery", monogram: "PP", tone: "peach", status: "active" },
      {
        id: "marigold-paper",
        name: "Marigold Paper Co.",
        kind: "Cards and gift wrap",
        monogram: "MP",
        tone: "peach",
        status: "invited",
      },
      { id: "cedar-wick", name: "Cedar & Wick", kind: "Candles", monogram: "CW", tone: "plum", status: "invited" },
    ],
    quotes: [
      {
        id: "quote-priya",
        text: "The bouquet was already at the bakery when I arrived, wrapped and ready. It made the whole pickup feel easy.",
        name: "Priya S.",
        order: "Garden bouquet with a birthday cake",
      },
      {
        id: "quote-elena",
        text: "I came for a cake and left with the prettiest small bouquet. My daughter kept it by her bed all week.",
        name: "Elena M.",
        order: "Petite bouquet with a birthday cake",
      },
    ],
  },
};
