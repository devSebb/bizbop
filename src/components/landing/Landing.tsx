import type { Business } from "@/components/landing/showcase";
import { Art } from "@/components/shared/illustrations";
import type { ItemView } from "@/components/view";
import type { ShopId } from "@/lib/contracts";

// The landing page and the shop picker. Display only: prices arrive already formatted
// from the engine's offers, and every button hands control back to Experience.

export type ShopperCard = {
  id: string;
  name: string;
  initials: string;
  story: string;
  // Null until the browser has loaded, because the request names a date.
  ask: string | null;
  outcome: string;
};

type LandingProps = {
  items: ItemView[];
  pickup: string;
  resume: boolean;
  shoppers: ShopperCard[];
  businesses: Business[];
  onBuy: () => void;
  onSell: () => void;
  onShopAs: (id: string) => void;
  onOpenShop: (shop: ShopId) => void;
};

const steps = [
  {
    title: "Tell us the occasion",
    body: "Say it in your own words: how many guests, your budget and when you can pick up. You check every detail before anything is matched.",
  },
  {
    title: "Neighbors team up",
    body: "BizBop pairs a cake from the bakery with a bouquet from the florist down the street, and shows one total before tax.",
  },
  {
    title: "Both shops say yes",
    body: "Each shop approves the exact bundle. The florist walks the flowers to the bakery, so you make one stop.",
  },
];

const forShoppers = [
  ["One budget, no surprises", "You see the full total before you ask for anything, and how it compares to your budget."],
  ["One trip", "Everything waits together at one counter, at the time you chose."],
  ["Straight answers", "If nothing fits, BizBop tells you why and helps you look at other shops nearby."],
];

const forBusinesses = [
  ["Your terms stay yours", "Set your stock and the least you will accept. Only your shop sees your minimum."],
  ["You approve every request", "Nothing is promised to a shopper until you say yes to those exact terms."],
  ["Customers from next door", "When a neighbor's customer adds your item, their sale becomes yours too."],
];

export function Landing({
  items,
  pickup,
  resume,
  shoppers,
  businesses,
  onBuy,
  onSell,
  onShopAs,
  onOpenShop,
}: LandingProps) {
  return (
    <div className="landing">
      <section className="hero" aria-labelledby="hero-title">
        <div className="hero-copy">
          <p className="eyebrow hero-rise">East Austin · Independent shops, one pickup</p>
          <h1 id="hero-title" tabIndex={-1}>
            <span className="hero-line">Shop the neighborhood.</span>
            <span className="hero-line hero-line--accent">
              <em>Pick up once.</em>
            </span>
          </h1>
          <p className="lede hero-rise hero-rise--late">
            BizBop brings the shops on your block together. Plan a birthday, set a budget, and get a cake and
            flowers from two local businesses, ready at one counter.
          </p>

          <div className="paths">
            <button type="button" className="path path--buy" onClick={onBuy}>
              <span className="path-kicker">For shoppers</span>
              <span className="path-title">I want to buy local</span>
              <span className="path-body">
                Describe the party and see one bundle from two neighborhood shops.
              </span>
              <span className="path-go">
                {resume ? "Continue your request" : "Start shopping"} <span aria-hidden="true">→</span>
              </span>
            </button>
            <button type="button" className="path path--sell" onClick={onSell}>
              <span className="path-kicker">For shop owners</span>
              <span className="path-title">I am a local business</span>
              <span className="path-body">
                See requests from nearby shoppers, set your terms and approve what works.
              </span>
              <span className="path-go">
                Open my shop <span aria-hidden="true">→</span>
              </span>
            </button>
          </div>
        </div>

        <div className="hero-art">
          {items.map((item) => (
            <figure key={item.id} className={`hero-card hero-card--${item.art}`}>
              <div className="art-frame">
                <Art name={item.art} />
              </div>
              <figcaption>
                <strong>{item.name}</strong>
                <span>
                  {item.shop} · {item.price}
                </span>
              </figcaption>
            </figure>
          ))}
          <p className="hero-chip">
            <span className="hero-chip-dot" aria-hidden="true" />
            One pickup · {pickup}
          </p>
        </div>
      </section>

      <section id="how" className="band" aria-labelledby="how-title">
        <p className="eyebrow">How it works</p>
        <h2 id="how-title" className="section-title">
          Three steps from idea to pickup
        </h2>
        <ol className="steps">
          {steps.map((step, index) => (
            <li key={step.title} className="step">
              <span className="step-number" aria-hidden="true">
                {index + 1}
              </span>
              <h3>{step.title}</h3>
              <p>{step.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="band audiences" aria-label="Who BizBop is for">
        <article className="audience audience--buy">
          <p className="eyebrow">For shoppers</p>
          <h2 className="section-title">Buy local without the running around</h2>
          <ul className="points">
            {forShoppers.map(([title, body]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{body}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="button" onClick={onBuy}>
            {resume ? "Continue your request" : "Start shopping"}
          </button>
        </article>
        <article className="audience audience--sell">
          <p className="eyebrow">For local businesses</p>
          <h2 className="section-title">Sell alongside your neighbors</h2>
          <ul className="points">
            {forBusinesses.map(([title, body]) => (
              <li key={title}>
                <strong>{title}</strong>
                <span>{body}</span>
              </li>
            ))}
          </ul>
          <button type="button" className="button button--quiet" onClick={onSell}>
            Open my shop
          </button>
        </article>
      </section>

      <section id="try" className="band" aria-labelledby="try-title">
        <p className="eyebrow">See it in action</p>
        <h2 id="try-title" className="section-title">
          Start from a sample shopper
        </h2>
        <p className="band-lede">
          Pick someone and their request is filled in for you. The tag shows where it leads with today's shop terms.
        </p>
        <ul className="shoppers">
          {shoppers.map((shopper) => (
            <li key={shopper.id} className="shopper">
              <div className="shopper-head">
                <span className="avatar" aria-hidden="true">
                  {shopper.initials}
                </span>
                <div>
                  <h3>{shopper.name}</h3>
                  <p className="shopper-story">{shopper.story}</p>
                </div>
              </div>
              {shopper.ask ? <p className="shopper-ask">“{shopper.ask}”</p> : null}
              <p className="tag">{shopper.outcome}</p>
              <button type="button" className="button button--quiet button--small" onClick={() => onShopAs(shopper.id)}>
                Shop as {shopper.name.split(" ")[0]}
              </button>
            </li>
          ))}
        </ul>
      </section>

      <section id="shops" className="band" aria-labelledby="shops-title">
        <p className="eyebrow">On the block</p>
        <h2 id="shops-title" className="section-title">
          Neighborhood shops
        </h2>
        <p className="band-lede">Two shops are open for bundles today. More sample listings show where the block is headed.</p>
        <ShopGrid businesses={businesses} onOpenShop={onOpenShop} />
      </section>

      <section className="closing" aria-labelledby="closing-title">
        <h2 id="closing-title" className="section-title">
          Keep it on the block
        </h2>
        <p>One request, two neighborhood shops, one pickup.</p>
        <div className="actions">
          <button type="button" className="button" onClick={onBuy}>
            I want to buy local
          </button>
          <button type="button" className="button button--quiet" onClick={onSell}>
            I am a local business
          </button>
        </div>
      </section>
    </div>
  );
}

function ShopGrid({ businesses, onOpenShop }: { businesses: Business[]; onOpenShop: (shop: ShopId) => void }) {
  return (
    <ul className="shop-grid">
      {businesses.map((business) => {
        const { shopId } = business;
        return (
          <li key={business.id} className={`shop-card${shopId ? " shop-card--open" : ""}`}>
            <p className="shop-card-kind">{business.kind}</p>
            <h3>{business.name}</h3>
            <p className="shop-card-blurb">{business.blurb}</p>
            {shopId ? (
              <button type="button" className="button button--small" onClick={() => onOpenShop(shopId)}>
                Open shop view
              </button>
            ) : (
              <p className="tag tag--outline">Sample listing · Joining soon</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}

type BusinessStartProps = {
  businesses: Business[];
  // One line per working shop about what is waiting for it.
  waiting: Record<ShopId, string>;
  canSeed: boolean;
  seedLabel: string;
  // Why nothing can be sent, when that is the case.
  seedNote: string | null;
  onSeed: () => void;
  onOpenShop: (shop: ShopId) => void;
  onBack: () => void;
};

export function BusinessStart({ businesses, waiting, canSeed, seedLabel, seedNote, onSeed, onOpenShop, onBack }: BusinessStartProps) {
  const open = businesses.filter((business) => business.shopId !== null);
  const joining = businesses.filter((business) => business.shopId === null);
  return (
    <section className="business" aria-labelledby="business-title">
      <button type="button" className="back-link" onClick={onBack}>
        ← Back to home
      </button>
      <p className="eyebrow">For local businesses</p>
      <h1 id="business-title" className="section-title" tabIndex={-1}>
        Which shop is yours?
      </h1>
      <p className="band-lede">
        Open a shop to see what shoppers asked for, set your own terms and approve or decline each request.
      </p>

      <ul className="shop-grid shop-grid--two">
        {open.map((business) => {
          const shopId = business.shopId as ShopId;
          return (
            <li key={business.id} className="shop-card shop-card--open">
              <p className="shop-card-kind">{business.kind}</p>
              <h2>{business.name}</h2>
              <p className="shop-card-blurb">{business.blurb}</p>
              <p className="tag">{waiting[shopId]}</p>
              <button type="button" className="button" onClick={() => onOpenShop(shopId)}>
                Open {business.name}
              </button>
            </li>
          );
        })}
      </ul>

      <div className="seed">
        <div>
          <h2 className="subhead">Nothing to review yet?</h2>
          <p>Send both shops a request to review: a birthday cake and a bouquet for one pickup.</p>
          <p className="seed-note" role="status">
            {seedNote ?? ""}
          </p>
        </div>
        <button type="button" className="button button--quiet" onClick={onSeed} disabled={!canSeed}>
          {seedLabel}
        </button>
      </div>

      <h2 className="subhead">More shops joining the block</h2>
      <ShopGrid businesses={joining} onOpenShop={onOpenShop} />
    </section>
  );
}
