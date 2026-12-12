import Image from "next/image";
import Link from "next/link";
import { accountIds, accounts, disclosure } from "@/components/accounts";
import { formatCents, formatTime } from "@/components/format";
import { businesses } from "@/components/landing/showcase";
import { samplePhotos } from "@/components/sample/photos";
import { Art, type ArtName } from "@/components/shared/illustrations";
import { offersFor } from "@/lib/bundle";
import { austinToday, makeDemo, sampleBrief, shops } from "@/lib/fixtures";

// The landing page: where a shopper or a shop owner starts. Display only. Prices come from
// the engine's offers, and every path leads into one of the sample accounts.

const artFor: Record<string, ArtName> = { cake12: "cake", garden: "garden", petite: "petite" };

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

export function Landing() {
  const today = austinToday();
  const items = offersFor(makeDemo(today), "buyer");
  const pickup = `${shops.bakery}, ${formatTime(sampleBrief(today).pickupTime)}`;

  return (
    <div className="landing">
      <header className="landing-top">
        <div className="landing-brand">
          <p className="wordmark">BizBop</p>
          <p className="landing-tagline">Shop the neighborhood. Pick up once.</p>
        </div>
        <nav className="landing-nav" aria-label="Main">
          <a href="#how">How it works</a>
          <a href="#shops">Shops</a>
          <a href="#accounts">For businesses</a>
          <Link className="button button--small" href="/buyer">
            Start shopping
          </Link>
        </nav>
      </header>

      <main id="main" className="landing-main">
        <section className="hero" aria-labelledby="hero-title">
          <div className="hero-copy">
            <p className="eyebrow hero-rise">East Austin · Independent shops, one pickup</p>
            <h1 id="hero-title">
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
              <Link className="path path--buy" href="/buyer">
                <span className="path-kicker">For shoppers</span>
                <span className="path-title">I want to buy local</span>
                <span className="path-body">Describe the party and see one bundle from two neighborhood shops.</span>
                <span className="path-go">
                  Start shopping <span aria-hidden="true">→</span>
                </span>
              </Link>
              <a className="path path--sell" href="#accounts">
                <span className="path-kicker">For shop owners</span>
                <span className="path-title">I am a local business</span>
                <span className="path-body">
                  See requests from nearby shoppers, set your terms and approve what works.
                </span>
                <span className="path-go">
                  Open my shop <span aria-hidden="true">→</span>
                </span>
              </a>
            </div>
          </div>

          <div className="hero-art">
            {items.map((item) => {
              const art = artFor[item.id] ?? "cake";
              return (
                <figure key={item.id} className={`hero-card hero-card--${art}`}>
                  <div className="art-frame">
                    <Art name={art} />
                  </div>
                  <figcaption>
                    <strong>{item.name}</strong>
                    <span>
                      {shops[item.shopId]} · {formatCents(item.priceCents)}
                    </span>
                  </figcaption>
                </figure>
              );
            })}
            <p className="hero-chip">
              <span className="hero-chip-dot" aria-hidden="true" />
              One pickup · {pickup}
            </p>
          </div>
        </section>

        {/* A slow strip of the shops on the block. Decorative: the same names are listed below. */}
        <div className="ticker" aria-hidden="true">
          <ul className="ticker-track">
            {[...businesses, ...businesses].map((business, index) => (
              <li key={`${business.id}-${index}`}>
                <span className="ticker-dot" />
                {business.name}
                <span className="ticker-kind">{business.kind}</span>
              </li>
            ))}
          </ul>
        </div>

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
            <Link className="button" href="/buyer">
              Start shopping
            </Link>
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
            <a className="button button--quiet" href="#accounts">
              Open my shop
            </a>
          </article>
        </section>

        <section id="accounts" className="band" aria-labelledby="accounts-title">
          <p className="eyebrow">Step inside</p>
          <h2 id="accounts-title" className="section-title">
            Choose a sample account
          </h2>
          <p className="band-lede">
            One shopper and two shop owners. Open them side by side to watch a request travel from the shopper to
            both shops.
          </p>
          <ul className="picker-list">
            {accountIds.map((id) => {
              const account = accounts[id];
              return (
                <li key={id} className={`picker-card picker-card--${account.tone}`}>
                  <div className="picker-who">
                    <span className={`avatar avatar--large avatar--${account.tone}`} aria-hidden="true">
                      {account.initials}
                    </span>
                    <div>
                      <p className="picker-name">{account.person}</p>
                      <p className="hint">
                        {id === "buyer" ? `Customer · ${account.area}` : `${account.business} · ${account.kind}`}
                      </p>
                    </div>
                  </div>
                  <p>{account.pitch}</p>
                  <p className="hint">Sees: {account.sees}</p>
                  <div className="actions">
                    <Link className="button" href={`/${id}`}>
                      Continue as {account.person.split(" ")[0]}
                    </Link>
                    <a className="button button--quiet" href={`/${id}`} target="_blank" rel="noopener">
                      Open in new tab
                    </a>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="shops" className="band" aria-labelledby="shops-title">
          <p className="eyebrow">On the block</p>
          <h2 id="shops-title" className="section-title">
            Neighborhood shops
          </h2>
          <p className="band-lede">
            Two shops are open for bundles today. More sample listings show where the block is headed.
          </p>
          <ul className="shop-grid">
            {businesses.map((business) => (
              <li key={business.id} className={`shop-card${business.shopId ? " shop-card--open" : ""}`}>
                <div className="shop-card-photo">
                  {business.shopId ? (
                    <Art name={business.shopId === "bakery" ? "cake" : "garden"} decorative />
                  ) : samplePhotos[business.id] ? (
                    <Image
                      src={samplePhotos[business.id]!.src}
                      alt=""
                      fill
                      sizes="(min-width: 56rem) 17rem, (min-width: 40rem) 50vw, 100vw"
                    />
                  ) : null}
                </div>
                <p className="shop-card-kind">{business.kind}</p>
                <h3>{business.name}</h3>
                <p className="shop-card-blurb">{business.blurb}</p>
                {business.shopId ? (
                  <Link className="button button--small" href={`/${business.shopId}`}>
                    Open shop
                  </Link>
                ) : (
                  <p className="shop-card-soon">Sample listing · Joining soon</p>
                )}
              </li>
            ))}
          </ul>
        </section>

        <section className="closing" aria-labelledby="closing-title">
          <h2 id="closing-title" className="section-title">
            Keep it on the block
          </h2>
          <p>One request, two neighborhood shops, one pickup.</p>
          <div className="actions">
            <Link className="button" href="/buyer">
              I want to buy local
            </Link>
            <a className="button button--quiet" href="#accounts">
              I am a local business
            </a>
          </div>
        </section>
      </main>

      <footer className="landing-foot">
        <p>{disclosure}</p>
      </footer>
    </div>
  );
}
