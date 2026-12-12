import { Art } from "@/components/shared/illustrations";
import type { ShopView } from "@/components/view";

// One shared review surface for both shops. It only ever receives its own shop's terms,
// so a minimum payout is never rendered in the buyer view or in the other shop's view.
export function ShopWorkspace({ view }: { view: ShopView }) {
  return (
    <section className="shop" aria-labelledby="shop-title">
      <p className="eyebrow">
        {view.shop} · {view.place}
      </p>
      <h1 id="shop-title" tabIndex={-1} className="section-title">
        Waiting for the buyer
      </h1>
      <p className="lede">
        No request has been sent to this shop yet. When a buyer asks for the bundle, the proposal appears here for you
        to approve or decline.
      </p>

      <h2 className="subhead">Your terms for this pickup</h2>
      <ul className="terms">
        {view.offers.map((offer) => (
          <li key={offer.id} className="term">
            <div className="art-frame art-frame--small">
              <Art name={offer.art} decorative />
            </div>
            <div className="term-body">
              <p className="term-name">{offer.name}</p>
              <dl className="term-facts">
                <div>
                  <dt>Price</dt>
                  <dd>{offer.price}</dd>
                </div>
                <div>
                  <dt>Your minimum payout</dt>
                  <dd>{offer.minimum}</dd>
                </div>
                <div>
                  <dt>Units</dt>
                  <dd>{offer.units}</dd>
                </div>
              </dl>
            </div>
          </li>
        ))}
      </ul>

      <h2 className="subhead">Your part of the handoff</h2>
      <p className="handoff">{view.responsibility}</p>

      <p className="hint">Only this shop sees its minimum payout. Demo roles are a simulation in this browser.</p>
    </section>
  );
}
