// Presentation-only preview copy taken from docs/CONTRACT.md.
// J3 replaces it with makeDemo(today) from @/lib/fixtures. No pricing logic lives here.
const preview = {
  shop: "Pecan Porch Bakes",
  area: "East Austin",
  item: "Birthday cake for 12",
  price: "$64",
} as const;

export default function Home() {
  return (
    <div className="shell">
      <header className="masthead">
        <p className="wordmark">BizBop</p>
        <p className="masthead-tagline">Shop the neighborhood. Pick up once.</p>
      </header>

      <main id="main" className="storefront">
        <section className="storefront-intro" aria-labelledby="storefront-title">
          <p className="eyebrow">
            {preview.shop} · {preview.area}
          </p>
          <h1 id="storefront-title">{preview.item}</h1>
          <p className="price">
            <span className="price-amount">{preview.price}</span>
            <span className="price-note">before tax</span>
          </p>
          <p className="lede">
            A florist down the street can add flowers to this cake. You pick up
            both at the bakery, in one stop.
          </p>
        </section>

        <aside className="promise" aria-label="How a shared pickup works">
          <ol className="promise-list">
            <li>
              <span className="promise-count">One</span>
              <span className="promise-label">birthday request</span>
            </li>
            <li>
              <span className="promise-count">Two</span>
              <span className="promise-label">neighborhood shops</span>
            </li>
            <li>
              <span className="promise-count">One</span>
              <span className="promise-label">pickup</span>
            </li>
          </ol>
        </aside>
      </main>

      <footer className="site-footer">
        <p className="demo-note">
          <strong>Demo · No order placed.</strong> Shops, prices and approvals
          are fictional.
        </p>
      </footer>
    </div>
  );
}
