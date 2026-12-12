// Fictional sample orders for each shop's pipeline board. None of these are real orders.
// The board is built from the same sample pickups and orders the rest of the shop page
// lists, so a name or a date never appears in one place and not the other. The live
// request is added by the Pipeline component from the engine's own status.

import { formatCents, formatTime } from "@/components/format";
import { shopSamples } from "@/components/sample/shop";
import type { ShopId } from "@/lib/contracts";

export type PipelineStage = "new" | "decide" | "waiting" | "approved" | "picked";

export type PipelineCard = {
  id: string;
  stage: PipelineStage;
  title: string;
  when: string;
  detail: string;
  payout: string;
  // True only for the request in this walkthrough.
  live?: boolean;
};

export const stages: { id: PipelineStage; label: string; hint: string }[] = [
  { id: "new", label: "New", hint: "A customer is choosing" },
  { id: "decide", label: "Needs your decision", hint: "Checked by your agent" },
  { id: "waiting", label: "Waiting on partner", hint: "You already approved" },
  { id: "approved", label: "Approved", hint: "Both shops said yes" },
  { id: "picked", label: "Picked up", hint: "Paid at the counter" },
];

// One request that a customer has not sent yet. Each shop sees only its own item and price.
const browsing: Record<ShopId, { date: string; time: string; customer: string; items: string; payoutCents: number }> = {
  bakery: {
    date: "2026-12-29",
    time: "12:30",
    customer: "Sam W.",
    items: "Birthday cake serving 12, customer is adding flowers",
    payoutCents: 6400,
  },
  florist: {
    date: "2026-12-29",
    time: "12:30",
    customer: "Sam W.",
    items: "Petite bouquet with a birthday cake",
    payoutCents: 2400,
  },
};

// "2026-12-17" to "Thu, Dec 17". A wall date, so it is formatted in UTC.
function shortDay(date: string): string {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return date;
  return new Intl.DateTimeFormat("en-US", { weekday: "short", month: "short", day: "numeric", timeZone: "UTC" }).format(
    new Date(Date.UTC(year, month - 1, day)),
  );
}

// How many picked-up orders are shown as cards. The rest are counted and listed in the table below the board.
const PICKED_SHOWN = 2;

export function pipelineFor(shop: ShopId): { cards: PipelineCard[]; pickedMore: number } {
  const sample = shopSamples[shop];
  const fresh = browsing[shop];
  const cards: PipelineCard[] = [
    {
      id: "browsing",
      stage: "new",
      title: fresh.customer,
      when: `${shortDay(fresh.date)} · ${formatTime(fresh.time)}`,
      detail: fresh.items,
      payout: `Would pay you ${formatCents(fresh.payoutCents)}`,
    },
    ...sample.upcoming.map((pickup): PipelineCard => ({
      id: pickup.id,
      stage: pickup.status === "approved" ? "approved" : "waiting",
      title: pickup.customer,
      when: `${shortDay(pickup.date)} · ${formatTime(pickup.time)}`,
      detail: pickup.items,
      payout: `Pays you ${formatCents(pickup.payoutCents)}`,
    })),
    ...sample.orders.slice(0, PICKED_SHOWN).map((order): PipelineCard => ({
      id: order.id,
      stage: "picked",
      title: order.customer,
      when: shortDay(order.date),
      detail: order.items,
      payout: `Paid you ${formatCents(order.payoutCents)}`,
    })),
  ];
  return { cards, pickedMore: Math.max(0, sample.orders.length - PICKED_SHOWN) };
}
