// Where the shared request stands and what the person looking at this account should do next.
// Status, approvals and declines are read from the engine (plan, sellerDecision). This file
// only words them, so the walkthrough can never disagree with the screens below it.

import { type AccountId, accounts } from "@/components/accounts";
import { sellerDecision } from "@/lib/agent";
import { plan } from "@/lib/bundle";
import type { ShopId, Workspace } from "@/lib/contracts";
import { shops } from "@/lib/fixtures";

export type GuideStep = { label: string; state: "done" | "now" | "later" };
export type GuideLink = { href: string; label: string };

export type GuideView = {
  steps: GuideStep[];
  // act: this account has something to do. wait: someone else does. done: finished.
  // stuck: the request cannot go further as it is.
  tone: "act" | "wait" | "done" | "stuck";
  title: string;
  text: string;
  // Other accounts to open next, when the next move is theirs.
  links: GuideLink[];
};

const first = (id: AccountId) => accounts[id].person.split(" ")[0] ?? accounts[id].person;
const at = (id: ShopId) => `${first(id)} at ${shops[id]}`;
const open = (id: AccountId): GuideLink => ({ href: `/${id}`, label: `Open ${first(id)}’s account` });

const RESET = "Choose “Reset sample data” in the account menu to start again.";
const SAMPLE = "It is a proposal only: nothing was ordered, charged or reserved.";

export function guideView(w: Workspace, today: string, viewer: AccountId): GuideView {
  const p = plan(w, today);
  const ready = p.status === "ready";
  const asked = p.status === "pending" || ready;
  const reached = [asked, ready, ready];
  const current = reached.indexOf(false);
  const labels = [
    `${first("buyer")} asks for a cake and flowers`,
    `${first("bakery")} and ${first("florist")} each approve`,
    "One pickup is agreed",
  ];
  const steps: GuideStep[] = labels.map((label, index) => ({
    label,
    state: reached[index] ? "done" : index === current ? "now" : "later",
  }));
  const say = (tone: GuideView["tone"], title: string, text: string, links: GuideLink[] = []): GuideView => ({
    steps,
    tone,
    title,
    text,
    links,
  });

  const buyer = first("buyer");
  const declined: ShopId | null = w.excludedShopIds[0] ?? null;

  if (viewer === "buyer") {
    if (ready) {
      return say("done", "Both shops said yes", `They approved one pickup at ${shops.bakery} for your cake and flowers. ${SAMPLE}`);
    }
    if (p.status === "pending") {
      const waiting = (["bakery", "florist"] as const).filter((shop) => w.approvals[shop] !== w.revision);
      return say(
        "wait",
        "Waiting on the shops",
        `${waiting.map(at).join(" and ")} still ${waiting.length === 1 ? "needs" : "need"} to approve. Open ${waiting.length === 1 ? "that account" : "each account"} to answer as the shop.`,
        waiting.map(open),
      );
    }
    if (p.status === "proposed") {
      return say("act", "Your turn", "BizBop matched a cake and a bouquet within your budget. Check it, then press “Request both items” to ask the two shops.");
    }
    if (declined) return say("stuck", `${shops[declined]} declined`, `Without that shop the bundle cannot be completed. ${RESET}`);
    if (p.status === "blocked") {
      return say("stuck", "No bundle fits yet", "The reason is below. Edit your details, change the budget or look at other Austin shops.");
    }
    if (w.brief) {
      return say("act", "Your details need a change", "These two shops offer a cake and a bouquet for pickup in East Austin. Edit your request to continue.");
    }
    return say("act", "Start here", "Tell BizBop what you are planning, check the details it fills in, then ask both shops to approve one bundle.");
  }

  const partner: ShopId = viewer === "bakery" ? "florist" : "bakery";
  const toBuyer = [open("buyer")];

  if (ready) {
    return say("done", "Both shops said yes", `You both approved one pickup at ${shops.bakery} for ${buyer}’s cake and flowers. ${SAMPLE}`, [
      { href: "/buyer", label: `See what ${buyer} sees` },
    ]);
  }
  if (p.status === "pending") {
    if (w.approvals[viewer] !== w.revision) {
      return say("act", "Your turn", `${buyer}’s request is waiting below. Approve it, change your terms first, or decline.`);
    }
    return say("wait", `Waiting on ${first(partner)}`, `You approved. ${at(partner)} still needs to answer.`, [open(partner)]);
  }
  if (p.status === "proposed") {
    return say(
      "wait",
      "Nothing to decide yet",
      `${buyer} is looking at a bundle with your item and has not asked the shops yet. In ${buyer}’s account, press “Request both items”.`,
      toBuyer,
    );
  }
  if (declined === viewer) return say("stuck", "You declined this request", `Your items stay out of it. ${RESET}`);
  if (declined) return say("stuck", `${shops[declined]} declined`, `The bundle cannot be completed without that shop. ${RESET}`);
  if (p.status === "blocked") {
    const decision = viewer === "florist" ? sellerDecision(w, today) : null;
    if (decision?.action === "recover" && decision.alternatives.some((option) => option.kind === "verify_cost")) {
      return say("act", "Your turn", `${buyer}’s request falls short of your goal. Your agent lists ways it could still work below.`);
    }
    return say("stuck", "No bundle fits yet", `${buyer}’s request cannot be met as asked. ${buyer} can edit it or change the budget.`, toBuyer);
  }
  if (w.brief) return say("wait", "Nothing to decide yet", `${buyer} is still working on the request.`, toBuyer);
  return say(
    "wait",
    "Nothing to decide yet",
    `${buyer} has not asked for a bundle. Open ${buyer}’s account to start one, then come back here to answer as ${shops[viewer]}.`,
    toBuyer,
  );
}

// The customer can be on a screen where the usual next step is not on offer: editing details,
// holding an unapplied budget change, or back at the start with a request already open.
// Say what that screen needs instead of pointing at a button that is not there.
export function onBuyerScreen(
  view: GuideView,
  screen: string,
  state: { hasRequest: boolean; budgetEdited: boolean },
): GuideView {
  if (screen === "form" && state.hasRequest) {
    return { ...view, tone: "act", title: "Editing your details", text: "Confirm the details below to see your bundle again.", links: [] };
  }
  if (screen === "review" && state.budgetEdited) {
    return {
      ...view,
      tone: "act",
      title: "Finish your budget change",
      text: "Press “Update budget” or “Undo” below. The shops’ answers show again once the budget is settled.",
      links: [],
    };
  }
  if (screen === "storefront" && state.hasRequest) {
    return { ...view, text: `${view.text} Your request is under “View current request” below.` };
  }
  return view;
}
