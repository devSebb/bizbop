"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { z } from "zod";
import { postJson } from "@/components/api";
import { RequestForm } from "@/components/buyer/RequestForm";
import { BundleReview } from "@/components/bundle/BundleReview";
import { GapPanel } from "@/components/bundle/GapPanel";
import {
  centsToInput,
  formatCents,
  formatDate,
  formatDay,
  formatRetrieved,
  formatTime,
  hostOf,
} from "@/components/format";
import { BusinessStart, Landing } from "@/components/landing/Landing";
import { businesses, shoppers, type Shopper } from "@/components/landing/showcase";
import { ShopWorkspace } from "@/components/merchant/ShopWorkspace";
import { DemoRoles } from "@/components/shared/DemoRoles";
import type { ArtName } from "@/components/shared/illustrations";
import { loadSaved, save } from "@/components/storage";
import { Storefront } from "@/components/storefront/Storefront";
import type {
  BriefFields,
  GapView,
  ItemView,
  OfferDraft,
  ParseView,
  ResearchView,
  ReviewView,
  Role,
  ShopView,
} from "@/components/view";
import { discoveryFor, offersFor, plan, transition } from "@/lib/bundle";
import {
  type Brief,
  type BundleEvent,
  type Plan,
  type ShopId,
  type Workspace,
  parseBriefFields,
  parseMoney,
  workspaceSchema,
} from "@/lib/contracts";
import { austinToday, makeDemo, sampleBrief, shops } from "@/lib/fixtures";

// Every price, total, status and approval on screen comes from src/lib. This file only
// chooses which screen is showing, turns engine output into display text, and sends events.

type BuyerStep = "storefront" | "request" | "result";
// home: the landing page. business: the shop picker. app: the shopper and shop screens.
type View = "home" | "business" | "app";

const artFor: Record<string, ArtName> = { cake12: "cake", garden: "garden", petite: "petite" };
const HANDOFF_BY = "10:30 am";
const AREA = "East Austin";

const emptyFields: BriefFields = {
  guests: "",
  budget: "",
  date: "",
  pickupTime: "",
  area: "",
  wantsCake: true,
  wantsFlowers: true,
  fulfillment: "pickup",
};

const fieldProblems: Record<string, string> = {
  guests: "Enter the number of guests as a whole number above zero.",
  budgetCents: "Enter your budget before tax in dollars, like 100 or 87.99.",
  date: "Choose a pickup date.",
  pickupTime: "Choose a pickup time.",
  area: "Enter the pickup area.",
  fulfillment: "Choose pickup or delivery.",
  wantsCake: "Say whether you want a cake.",
  wantsFlowers: "Say whether you want flowers.",
};

const gapHeadlines: Record<NonNullable<Plan["gap"]>, string> = {
  flowers: "Flowers are not available for this pickup",
  cake: "The cake is not available for this request",
  budget: "No cake and bouquet pair fits this budget",
  pickup: "This pickup cannot be met",
};

// Shapes of the two route replies, checked at the HTTP boundary before anything is shown.
const briefReply = z.object({
  fields: z.object({
    guests: z.number().nullable(),
    budgetCents: z.number().nullable(),
    date: z.string().nullable(),
    pickupTime: z.string().nullable(),
    area: z.string().nullable(),
    wantsCake: z.boolean().nullable(),
    wantsFlowers: z.boolean().nullable(),
    fulfillment: z.enum(["pickup", "delivery"]).nullable(),
  }),
  question: z.string().nullable(),
});

const discoverReply = z.object({
  leads: z.array(
    z.object({
      name: z.string(),
      url: z.string(),
      retrievedAt: z.string(),
      basis: z.enum(["extract", "search"]),
      excerpt: z.string().nullable(),
      observedPriceCents: z.number().nullable(),
      fit: z.enum(["check", "conflict"]),
      reason: z.string(),
    }),
  ),
  state: z.enum(["review", "empty", "manual", "partial", "unverified"]).optional(),
});

// How much of the evidence was actually checked, in the server's own terms.
const researchNotes: Record<string, string | null> = {
  review: null,
  empty: null,
  partial: "Some pages had no sentence that supports a price or a pickup rule.",
  manual: "Claude could not read these pages just now, so nothing here is verified. Open each source yourself.",
  unverified: "The pages could not be opened, so these are search links only.",
};

type ParsedFields = z.infer<typeof briefReply>["fields"];

// Unknown facts from Claude stay unknown. A null becomes an empty field or an unanswered
// choice that the buyer must fill in before confirming. Nothing is assumed.
function fieldsFromParse(parsed: ParsedFields): BriefFields {
  return {
    guests: parsed.guests === null ? "" : String(parsed.guests),
    budget: parsed.budgetCents === null ? "" : centsToInput(parsed.budgetCents),
    date: parsed.date ?? "",
    pickupTime: parsed.pickupTime ?? "",
    area: parsed.area ?? "",
    wantsCake: parsed.wantsCake,
    wantsFlowers: parsed.wantsFlowers,
    fulfillment: parsed.fulfillment ?? "",
  };
}

function fieldsFromBrief(brief: Brief): BriefFields {
  return {
    guests: String(brief.guests),
    budget: centsToInput(brief.budgetCents),
    date: brief.date,
    pickupTime: brief.pickupTime,
    area: brief.area,
    wantsCake: brief.wantsCake,
    wantsFlowers: brief.wantsFlowers,
    fulfillment: brief.fulfillment,
  };
}

function exampleTextFor(brief: Brief): string {
  return `Birthday for ${brief.guests} in ${brief.area} on ${formatDate(brief.date)}. Cake and a bouquet, up to ${formatCents(brief.budgetCents)} before tax. I can pick up at ${formatTime(brief.pickupTime)}.`;
}

type BuyerOffer = ReturnType<typeof offersFor>[number];

function itemView(offer: BuyerOffer): ItemView {
  return {
    id: offer.id,
    art: artFor[offer.id] ?? "cake",
    shop: shops[offer.shopId],
    name: offer.name,
    price: formatCents(offer.priceCents),
    quantity: offer.serves === null ? "1 bouquet" : "1 cake",
  };
}

function reviewView(workspace: Workspace, current: Plan): ReviewView | null {
  const { brief } = workspace;
  if (!brief || current.subtotalCents === null || current.remainingCents === null) return null;
  if (current.status !== "proposed" && current.status !== "pending" && current.status !== "ready") return null;

  const visible = offersFor(workspace, "buyer");
  const items = current.offerIds
    .map((id) => visible.find((offer) => offer.id === id))
    .filter((offer): offer is BuyerOffer => offer !== undefined)
    .map(itemView);

  return {
    status: current.status,
    proposal: {
      items,
      total: `${formatCents(current.subtotalCents)} before tax`,
      budgetNote:
        current.remainingCents === 0 ? "exactly on budget" : `${formatCents(current.remainingCents)} under budget`,
      pickup: {
        day: formatDay(brief.date),
        time: formatTime(brief.pickupTime),
        place: `${shops.bakery}, ${brief.area}`,
        handoff: `${shops.florist} brings the flowers to the bakery by ${HANDOFF_BY}.`,
      },
    },
    changeNote:
      current.reasons.length > 0
        ? `${current.reasons.join(" ")} New total ${formatCents(current.subtotalCents)}.`
        : null,
    decisions: (["bakery", "florist"] as const).map((shop) => ({
      shop: shops[shop],
      approved: workspace.approvals[shop] === workspace.revision,
    })),
    budget: centsToInput(brief.budgetCents),
  };
}

function gapView(workspace: Workspace, current: Plan, canResearch: boolean): GapView {
  const { brief } = workspace;
  const kept = offersFor(workspace, "buyer").find((offer) => offer.id === current.previewOfferIds[0]);
  const missing = current.gap === "cake" ? "a cake" : "flowers";
  return {
    headline: current.gap ? gapHeadlines[current.gap] : "This bundle cannot be completed",
    reasons: current.reasons,
    kept: kept ? itemView(kept) : null,
    allowance:
      current.allowanceCents === null || !brief
        ? null
        : `${formatCents(current.allowanceCents)} left for ${missing} within your ${formatCents(brief.budgetCents)} budget`,
    canResearch,
  };
}

function shopView(workspace: Workspace, current: Plan, shop: ShopId): ShopView {
  // offersFor only reveals a minimum payout to the shop that owns the item.
  const own = offersFor(workspace, shop).filter((offer) => offer.shopId === shop);
  const partner: ShopId = shop === "bakery" ? "florist" : "bakery";
  const requested = current.status === "pending" || current.status === "ready";
  const mine = requested ? own.find((offer) => current.offerIds.includes(offer.id)) : undefined;
  const decided = workspace.approvals[shop] === workspace.revision;
  const partnerDecided = workspace.approvals[partner] === workspace.revision;
  const declined = workspace.excludedShopIds.includes(shop);
  const { brief } = workspace;
  const floor = (offer: (typeof own)[number]) => ("floorCents" in offer ? offer.floorCents : null);

  let headline = "Waiting for the buyer";
  let detail =
    "No request is waiting on this shop. When a buyer asks for the bundle, the proposal appears here for you to approve or decline.";
  if (declined) {
    headline = "You declined this request";
    detail = "Your items stay out of this buyer's proposals until you start over.";
  } else if (mine && current.status === "ready") {
    headline = "Both shops approved this version";
    detail = "Simulation only. No order was placed and no stock was reserved.";
  } else if (mine && decided) {
    headline = "You approved this version";
    detail = `Waiting for ${shops[partner]}.`;
  } else if (mine) {
    headline = `A buyer asked for your ${mine.name}`;
    detail = "Review this version. Your approval only counts for these exact terms.";
  }

  const mineFloor = mine ? floor(mine) : null;

  return {
    shop: shops[shop],
    place: AREA,
    headline,
    detail,
    responsibility:
      shop === "bakery"
        ? "Hold the cake and the wrapped flowers for one pickup at the bakery."
        : `Bring the wrapped flowers to ${shops.bakery} by ${HANDOFF_BY}.`,
    request:
      mine && brief && !declined
        ? {
            item: mine.name,
            payout: formatCents(mine.priceCents),
            minimum: mineFloor === null ? "Not set" : formatCents(mineFloor),
            pickup: `${formatDay(brief.date)} at ${formatTime(brief.pickupTime)}, at ${shops.bakery}`,
            source: shop === "florist" ? `Referred by ${shops.bakery}` : "Your customer added flowers from a neighbor",
            partner: `${shops[partner]} ${partnerDecided ? "has approved this version." : "has not decided yet."}`,
            decided,
          }
        : null,
    offers: own.map((offer) => {
      const minimum = floor(offer);
      return {
        id: offer.id,
        art: artFor[offer.id] ?? "cake",
        name: offer.name,
        price: formatCents(offer.priceCents),
        minimum: minimum === null ? "Not set" : formatCents(minimum),
        units: `${offer.available} available`,
        unitsValue: String(offer.available),
        minimumValue: minimum === null ? "" : centsToInput(minimum),
        handoff: offer.handoffConfirmed,
      };
    }),
  };
}

// What a sample shopper's request leads to right now, read from the engine's plan
// for the current shop terms. Never a promise written ahead of time.
function outcomeFor(result: Plan): string {
  if (result.status === "blocked") return result.gap ? gapHeadlines[result.gap] : "This bundle cannot be completed";
  if (result.status === "edit") return "Needs a few more details";
  if (result.offerIds.includes("garden")) return "Cake and the full bouquet fit the budget";
  return result.remainingCents === 0 ? "A smaller bouquet lands exactly on budget" : "A smaller bouquet fits the budget";
}

const viewHashes = ["#shop", "#business", "#bakery", "#florist"];

const parseIdle: ParseView = { available: true, state: "idle", message: null, question: null };

export function Experience() {
  const [today] = useState(() => austinToday());
  const [workspace, setWorkspace] = useState<Workspace>(() => makeDemo(today));
  const [loaded, setLoaded] = useState(false);
  const [persistent, setPersistent] = useState(true);
  const [recovered, setRecovered] = useState(false);

  const [view, setView] = useState<View>("home");
  const [role, setRole] = useState<Role>("buyer");
  const [step, setStep] = useState<BuyerStep>("storefront");
  const [cakeOnly, setCakeOnly] = useState(false);
  const [text, setText] = useState("");
  const [fields, setFields] = useState<BriefFields>(emptyFields);
  const [formProblems, setFormProblems] = useState<string[]>([]);
  const [budgetError, setBudgetError] = useState<string | null>(null);
  const [shopProblem, setShopProblem] = useState<string | null>(null);
  const [parse, setParse] = useState<ParseView>(parseIdle);
  const [research, setResearch] = useState<ResearchView>({ state: "idle" });

  const current = useMemo(() => plan(workspace, today), [workspace, today]);
  const example = useMemo(() => sampleBrief(today), [today]);
  const query = useMemo(() => discoveryFor(workspace, today), [workspace, today]);

  const main = useRef<HTMLElement>(null);
  const shownScreen = useRef("home");
  const parseCall = useRef<AbortController | null>(null);
  const researchCall = useRef<AbortController | null>(null);

  // Load saved state once, in the browser. Status is never stored: plan() derives it again.
  useEffect(() => {
    const saved = loadSaved<Workspace>((raw) => {
      const result = workspaceSchema.safeParse(raw);
      return result.success ? result.data : null;
    });
    setPersistent(saved.persistent);
    setRecovered(saved.corrupted);
    if (saved.value) {
      setWorkspace(saved.value);
      if (saved.value.brief) {
        setFields(fieldsFromBrief(saved.value.brief));
        setStep("result");
      }
    }
    // Deep links: /#shop, /#business, /#bakery and /#florist open that part directly.
    // Back and Forward move between the same places.
    const applyHash = () => {
      const hash = window.location.hash.slice(1);
      if (hash === "shop") {
        setRole("buyer");
        setView("app");
      } else if (hash === "business") setView("business");
      else if (hash === "bakery" || hash === "florist") {
        setRole(hash);
        setView("app");
      } else setView("home");
    };
    applyHash();
    setLoaded(true);
    window.addEventListener("popstate", applyHash);
    return () => window.removeEventListener("popstate", applyHash);
  }, []);

  // Keep the address in step with the screen so a reload or a shared link lands in the same
  // place. On the landing page, section links such as #how are left alone.
  useEffect(() => {
    if (!loaded) return;
    const target = view === "home" ? "" : view === "business" ? "#business" : role === "buyer" ? "#shop" : `#${role}`;
    const now = window.location.hash;
    if (now === target || (target === "" && !viewHashes.includes(now))) return;
    window.history.pushState(null, "", target || window.location.pathname + window.location.search);
  }, [loaded, view, role]);

  useEffect(() => {
    if (!loaded) return;
    setPersistent(save(workspace));
  }, [loaded, workspace]);

  // A new revision makes earlier research stale, including a reply still in flight.
  useEffect(() => {
    researchCall.current?.abort();
    researchCall.current = null;
    setResearch({ state: "idle" });
    setBudgetError(null);
    setShopProblem(null);
  }, [workspace.revision]);

  const dispatch = (event: BundleEvent) => {
    setWorkspace((before) => transition(before, event, today));
  };

  // Any edit, example, confirmation or screen change makes an in-flight parse stale.
  const cancelParse = () => {
    parseCall.current?.abort();
    parseCall.current = null;
    setParse(parseIdle);
  };

  const confirmDetails = () => {
    cancelParse();
    // An unanswered choice is passed through as null so the contract's own validation rejects it.
    const result = parseBriefFields({
      ...fields,
      fulfillment: fields.fulfillment === "" ? null : fields.fulfillment,
    } as Parameters<typeof parseBriefFields>[0]);
    if (!result.success) {
      const problems = result.error.issues.map((issue) => fieldProblems[String(issue.path[0])] ?? "Check the details.");
      setFormProblems([...new Set(problems)]);
      return;
    }
    setFormProblems([]);
    setCakeOnly(false);
    dispatch({ type: "confirm", brief: result.data });
    setStep("result");
  };

  const changeBudget = (budget: string) => {
    const { brief } = workspace;
    const budgetCents = parseMoney(budget);
    if (!brief || budgetCents === null || budgetCents <= 0) {
      setBudgetError(fieldProblems.budgetCents ?? "Check the budget.");
      return;
    }
    setBudgetError(null);
    setFields((before) => ({ ...before, budget: centsToInput(budgetCents) }));
    dispatch({ type: "confirm", brief: { ...brief, budgetCents } });
  };

  const saveOffer = (shop: ShopId, offerId: string, draft: OfferDraft) => {
    const floorCents = parseMoney(draft.minimum);
    const units = /^\d+$/.test(draft.units.trim()) ? Number(draft.units.trim()) : Number.NaN;
    if (!Number.isSafeInteger(units) || floorCents === null || floorCents <= 0) {
      setShopProblem("Enter whole units and a minimum payout in dollars, like 28 or 27.50.");
      return;
    }
    const offer = workspace.offers.find((candidate) => candidate.id === offerId && candidate.shopId === shop);
    if (!offer) return;
    setShopProblem(null);
    dispatch({
      type: "updateOffer",
      shopId: shop,
      offerId: offer.id,
      patch: { available: units, floorCents, handoffConfirmed: draft.handoff },
      revision: workspace.revision,
    });
  };

  const runParse = async () => {
    parseCall.current?.abort();
    const controller = new AbortController();
    parseCall.current = controller;
    setParse({ ...parseIdle, state: "loading" });
    const reply = await postJson(
      "/api/brief",
      { text: text.trim().slice(0, 2000), today },
      {
        validate: (raw) => {
          const result = briefReply.safeParse(raw);
          return result.success ? result.data : null;
        },
        timeoutMs: 12000,
        signal: controller.signal,
      },
    );
    if (parseCall.current !== controller) return;
    parseCall.current = null;
    if (!reply.ok) {
      setParse({ ...parseIdle, state: "error", message: reply.message });
      return;
    }
    setFields(fieldsFromParse(reply.data.fields));
    setFormProblems([]);
    setParse({ ...parseIdle, question: reply.data.question });
  };

  const runResearch = async () => {
    if (!query) return;
    researchCall.current?.abort();
    const controller = new AbortController();
    researchCall.current = controller;
    setResearch({ state: "loading" });
    const reply = await postJson("/api/discover", query, {
      validate: (raw) => {
        const result = discoverReply.safeParse(raw);
        return result.success ? result.data : null;
      },
      timeoutMs: 20000,
      signal: controller.signal,
    });
    // Superseded by an edit, a reset or a newer search: drop the reply.
    if (researchCall.current !== controller) return;
    researchCall.current = null;
    if (!reply.ok) {
      setResearch({ state: "error", message: `${reply.message} Your request is unchanged.` });
      return;
    }
    setResearch({
      state: "results",
      note: researchNotes[reply.data.state ?? "review"] ?? null,
      leads: reply.data.leads
        .filter((lead) => lead.url.startsWith("https://"))
        .map((lead) => ({
          name: lead.name,
          url: lead.url,
          host: hostOf(lead.url),
          basis: lead.basis === "extract" ? "Read from the shop's page" : "Search result only, not verified",
          excerpt: lead.excerpt,
          price: lead.observedPriceCents === null ? null : formatCents(lead.observedPriceCents),
          retrieved: formatRetrieved(lead.retrievedAt),
          conflict: lead.fit === "conflict",
          reason: lead.reason,
        })),
    });
  };

  const reset = () => {
    if (!window.confirm("Start over? This clears the request, both decisions and the history in this browser.")) {
      return;
    }
    parseCall.current?.abort();
    parseCall.current = null;
    researchCall.current?.abort();
    researchCall.current = null;
    dispatch({ type: "reset" });
    setText("");
    setFields(emptyFields);
    setFormProblems([]);
    setParse(parseIdle);
    setResearch({ state: "idle" });
    setCakeOnly(false);
    setRecovered(false);
    setRole("buyer");
    setStep("storefront");
    setView("home");
  };

  const go = (next: BuyerStep) => {
    cancelParse();
    setCakeOnly(false);
    setStep(next);
  };

  const goHome = () => {
    cancelParse();
    setView("home");
  };

  // The shopper path: the storefront, or the request already in progress.
  const startBuying = () => {
    cancelParse();
    setCakeOnly(false);
    setRole("buyer");
    if (workspace.brief === null && step === "result") setStep("storefront");
    setView("app");
  };

  const openShop = (shop: ShopId) => {
    cancelParse();
    setRole(shop);
    setView("app");
  };

  // A sample shopper only fills in the request. The shopper still confirms it.
  const shopAs = (shopper: Shopper) => {
    cancelParse();
    const brief = shopper.brief(example);
    setText(exampleTextFor(brief));
    setFields(fieldsFromBrief(brief));
    setFormProblems([]);
    setCakeOnly(false);
    setRole("buyer");
    setStep("request");
    setView("app");
  };

  // Gives the shops something to review. A request the shopper already confirmed is sent as it
  // is; only an empty workspace gets the sample. Nothing changes unless the engine has a bundle
  // to propose, so a blocked request is never half applied.
  const sendSampleRequest = () => {
    if (!canSeed) return;
    setWorkspace((before) => {
      const base = before.brief ? before : transition(before, { type: "confirm", brief: example }, today);
      if (plan(base, today).status !== "proposed") return before;
      return transition(base, { type: "request", revision: base.revision }, today);
    });
    if (!workspace.brief) setFields(fieldsFromBrief(example));
    setStep("result");
  };

  const cake = workspace.offers.find((offer) => offer.id === "cake12");
  const review = reviewView(workspace, current);
  // A confirmed request the engine cannot plan for goes back to the form with its reasons.
  const needsEdit = step === "result" && current.status === "edit";
  const showForm = step === "request" || needsEdit;
  const screen =
    view !== "app" ? view : role !== "buyer" ? "shop" : step === "storefront" ? "storefront" : showForm ? "form" : review ? "review" : "gap";
  const inApp = view === "app";
  const asBuyer = inApp && role === "buyer";
  const requested = current.status === "pending" || current.status === "ready";
  // What the shop picker's request button would send: the confirmed request, or the sample.
  const seedPlan = workspace.brief ? current : plan({ ...workspace, brief: example }, today);
  const canSeed = seedPlan.status === "proposed";
  const waitingFor = (shop: ShopId) =>
    workspace.excludedShopIds.includes(shop)
      ? "You declined the last request"
      : current.status === "ready"
        ? "Approved by both shops"
        : current.status === "pending"
          ? workspace.approvals[shop] === workspace.revision
            ? "You approved. Waiting on your neighbor"
            : "1 request waiting for your answer"
          : "No requests yet";

  // Move focus to the new heading whenever the buyer's screen changes, including a form
  // that turns into a review or a review that turns into a gap. Role changes leave focus
  // on the role switch so arrow keys keep working.
  useEffect(() => {
    const before = shownScreen.current;
    shownScreen.current = screen;
    if (before === screen) return;
    // Leaving or entering the landing page or the shop picker starts the new screen at its top.
    const paged = [before, screen].some((name) => name === "home" || name === "business");
    if (paged) window.scrollTo(0, 0);
    // Switching roles inside the app leaves focus on the role switch.
    else if (before === "shop" || screen === "shop") return;
    main.current?.querySelector<HTMLElement>("h1")?.focus({ preventScroll: paged });
  }, [screen]);

  return (
    <div className="shell">
      <header className="masthead">
        <div className="masthead-brand">
          <button type="button" className="wordmark wordmark-button" onClick={goHome} aria-label="BizBop home">
            BizBop
          </button>
          <p className="masthead-tagline">Shop the neighborhood. Pick up once.</p>
        </div>
        {inApp ? (
          <DemoRoles role={role} onChange={setRole} />
        ) : (
          <nav className="masthead-nav" aria-label="Main">
            {view === "home" ? (
              <>
                <a href="#how">How it works</a>
                <a href="#try">Sample shoppers</a>
                <a href="#shops">Shops</a>
              </>
            ) : null}
            <button type="button" className="nav-link" onClick={() => setView("business")}>
              For businesses
            </button>
            <button type="button" className="button button--small" onClick={startBuying}>
              {workspace.brief ? "Continue request" : "Start shopping"}
            </button>
          </nav>
        )}
      </header>

      <main id="main" ref={main} className={`stage${inApp ? "" : " stage--top"}`}>
        {view === "home" ? (
          <Landing
            items={offersFor(workspace, "buyer").map(itemView)}
            pickup={`${shops.bakery}, ${formatTime(example.pickupTime)}`}
            resume={workspace.brief !== null}
            shoppers={shoppers.map(({ id, name, initials, story, brief }) => ({
              id,
              name,
              initials,
              story,
              outcome: outcomeFor(plan({ ...workspace, brief: brief(example) }, today)),
              // The request names a date, and the server's clock may be a day off from the
              // browser's. Show it once the browser has loaded.
              ask: loaded ? exampleTextFor(brief(example)) : null,
            }))}
            businesses={businesses}
            onBuy={startBuying}
            onSell={() => setView("business")}
            onShopAs={(id) => {
              const shopper = shoppers.find((candidate) => candidate.id === id);
              if (shopper) shopAs(shopper);
            }}
            onOpenShop={openShop}
          />
        ) : null}

        {view === "business" ? (
          <BusinessStart
            businesses={businesses}
            waiting={{ bakery: waitingFor("bakery"), florist: waitingFor("florist") }}
            canSeed={canSeed}
            seedLabel={
              requested
                ? "A request is already waiting"
                : !canSeed
                  ? "Nothing to send right now"
                  : workspace.brief
                    ? "Send the current request"
                    : "Send a sample request"
            }
            seedNote={requested || canSeed ? null : (seedPlan.reasons[0] ?? "No bundle fits the current request.")}
            onSeed={sendSampleRequest}
            onOpenShop={openShop}
            onBack={goHome}
          />
        ) : null}

        {asBuyer && step === "storefront" ? (
          <Storefront
            shop={shops.bakery}
            area={AREA}
            item={cake?.serves ? `Birthday cake for ${cake.serves}` : "Birthday cake"}
            price={cake ? formatCents(cake.priceCents) : ""}
            cakeOnly={cakeOnly}
            resume={workspace.brief !== null}
            onAddFlowers={() => go(workspace.brief ? "result" : "request")}
            onKeepCakeOnly={() => setCakeOnly(true)}
          />
        ) : null}

        {asBuyer && showForm ? (
          <RequestForm
            text={text}
            fields={fields}
            exampleText={exampleTextFor(example)}
            confirmLabel="Confirm details"
            parse={parse}
            problems={formProblems.length > 0 ? formProblems : needsEdit ? current.reasons : []}
            onText={(value) => {
              cancelParse();
              setText(value);
            }}
            onFields={(value) => {
              cancelParse();
              setFields(value);
            }}
            onUseExample={() => {
              cancelParse();
              setText(exampleTextFor(example));
              setFields(fieldsFromBrief(example));
              setFormProblems([]);
            }}
            onParse={runParse}
            onConfirm={confirmDetails}
            onBack={() => go("storefront")}
          />
        ) : null}

        {asBuyer && step === "result" && review ? (
          <BundleReview
            view={review}
            notice={null}
            locked={null}
            budgetError={budgetError}
            onEdit={() => go("request")}
            onRequest={() => dispatch({ type: "request", revision: workspace.revision })}
            onBudget={changeBudget}
          />
        ) : null}

        {asBuyer && step === "result" && current.status === "blocked" ? (
          <GapPanel
            view={gapView(workspace, current, query !== null)}
            research={research}
            onResearch={runResearch}
            onEdit={() => go("request")}
          />
        ) : null}

        {inApp && role !== "buyer" ? (
          <ShopWorkspace
            key={role}
            view={shopView(workspace, current, role)}
            locked={null}
            problem={shopProblem}
            onApprove={() => dispatch({ type: "approve", shopId: role, revision: workspace.revision })}
            onDecline={() => dispatch({ type: "decline", shopId: role, revision: workspace.revision })}
            onSaveOffer={(offerId, draft) => saveOffer(role, offerId, draft)}
          />
        ) : null}
      </main>

      <footer className="site-footer">
        <div>
          <p className="fine-print">
            <strong>No order placed.</strong> Shops, shoppers, prices and approvals here are fictional samples.
          </p>
          <p className="fine-print" role="status">
            {!persistent ? "Session only: this browser is not saving your progress, so a reload starts over. " : ""}
            {recovered ? "Saved data could not be read and was replaced with a fresh start." : ""}
          </p>
        </div>
        <button type="button" className="button button--quiet button--small" onClick={reset}>
          Start over
        </button>
      </footer>
    </div>
  );
}
