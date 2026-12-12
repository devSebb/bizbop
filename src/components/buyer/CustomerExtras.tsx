import Image from "next/image";
import { formatCents, formatDate } from "@/components/format";
import { samplePhotos } from "@/components/sample/photos";
import {
  type PlanStepState,
  addOns,
  celebration,
  pastPickups,
  planStateLabel,
  savedShops,
} from "@/components/sample/customer";

// Presentational sections for the customer account page.
// Every value comes from fictional sample data and each section says so with a visible chip.

type CustomerExtrasProps = {
  firstName: string;
  // Already formatted, for example "Saturday, December 19, 2026".
  partyDay: string;
  // Where the three checklist steps really stand, read from the live request. When given,
  // these replace the sample states so the checklist never disagrees with the request.
  progress?: PlanStepState[];
  // The confirmed party size, when the customer has confirmed one.
  guests?: string;
};

function SampleChip() {
  return <span className="chip chip--quiet cx-sample">Sample data</span>;
}

export function CustomerExtras({
  firstName,
  partyDay,
  progress,
  guests,
}: CustomerExtrasProps) {
  return (
    <div className="cx">
      <section className="card cx-plan" aria-labelledby="cx-plan-title">
        <div className="card-head">
          <h2 id="cx-plan-title" className="cx-title">
            Your celebration
          </h2>
          <SampleChip />
        </div>

        <div className="cx-plan-body">
          <div className="cx-plan-summary">
            <p className="cx-occasion">{celebration.occasion}</p>
            <p className="cx-muted">
              {celebration.forWhom}. Here is where the plan stands, {firstName}.
            </p>
            <dl className="cx-facts">
              <div className="cx-fact">
                <dt>When</dt>
                <dd>{partyDay}</dd>
              </div>
              <div className="cx-fact">
                <dt>Party size</dt>
                <dd>{guests ?? celebration.guests}</dd>
              </div>
              <div className="cx-fact">
                <dt>Pickup</dt>
                <dd>{celebration.pickup}</dd>
              </div>
            </dl>
          </div>

          <div className="cx-plan-steps">
            <h3 className="cx-subtitle">Checklist</h3>
            <ol className="cx-steps">
              {celebration.steps.map((sample, index) => {
                const step = {
                  ...sample,
                  state: progress?.[index] ?? sample.state,
                };
                const state = planStateLabel[step.state];
                return (
                  <li
                    key={step.label}
                    className={`cx-step cx-step--${step.state}`}
                  >
                    <span className="cx-step-state">
                      <span className="cx-step-symbol" aria-hidden="true">
                        {state.symbol}
                      </span>
                      {state.text}
                    </span>
                    <span className="cx-step-text">
                      <span className="cx-step-label">{step.label}</span>
                      <span className="cx-muted cx-small">{step.note}</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </div>
        </div>
      </section>

      <section className="cx-block" aria-labelledby="cx-addons-title">
        <div className="card-head">
          <h2 id="cx-addons-title" className="cx-title">
            Add more from the block
          </h2>
          <SampleChip />
        </div>
        <p className="cx-muted cx-intro">
          Small shops near the bakery that could join the same pickup. They are
          not taking orders here yet.
        </p>
        <ul className="cx-grid">
          {addOns.map((addOn) => {
            const photo = samplePhotos[addOn.id];
            return (
              <li key={addOn.id} className="card cx-addon">
                {photo ? (
                  <div className="cx-photo">
                    <Image
                      src={photo.src}
                      alt={photo.alt}
                      fill
                      sizes="(min-width: 56rem) 24rem, (min-width: 40rem) 50vw, 100vw"
                    />
                  </div>
                ) : null}
                <div className="cx-addon-top">
                  {photo ? null : (
                    <span
                      className={`cx-tile cx-tile--${addOn.tone}`}
                      aria-hidden="true"
                    >
                      {addOn.monogram}
                    </span>
                  )}
                  <div className="cx-addon-name">
                    <p className="cx-addon-item">{addOn.item}</p>
                    <p className="cx-muted cx-small">
                      {addOn.shop} · {addOn.shopKind}
                    </p>
                  </div>
                </div>
                <p className="cx-muted cx-small">{addOn.detail}</p>
                <div className="cx-addon-foot">
                  <p className="cx-price">{formatCents(addOn.priceCents)}</p>
                  <span className="cx-soon">Sample listing · coming soon</span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card cx-history" aria-labelledby="cx-history-title">
        <div className="card-head">
          <h2 id="cx-history-title" className="cx-title">
            Your past pickups
          </h2>
          <SampleChip />
        </div>
        <ol className="cx-orders">
          {pastPickups.map((pickup) => {
            const total = pickup.lines.reduce(
              (sum, line) => sum + line.priceCents,
              0,
            );
            const shops = Array.from(
              new Set(pickup.lines.map((line) => line.shop)),
            );
            return (
              <li key={pickup.id} className="cx-order">
                <div className="cx-order-head">
                  <time className="cx-order-date" dateTime={pickup.date}>
                    {formatDate(pickup.date)}
                  </time>
                  <p className="cx-order-total">
                    <span className="cx-muted cx-small">Total </span>
                    {formatCents(total)}
                  </p>
                </div>
                <p className="cx-order-occasion">{pickup.occasion}</p>
                <ul className="cx-lines">
                  {pickup.lines.map((line) => (
                    <li key={`${line.item}-${line.shop}`} className="cx-line">
                      <span>
                        {line.item}{" "}
                        <span className="cx-muted">· {line.shop}</span>
                      </span>
                      <span className="cx-line-price">
                        {formatCents(line.priceCents)}
                      </span>
                    </li>
                  ))}
                </ul>
                <div className="cx-order-foot">
                  <span className="cx-status">
                    <span className="cx-status-symbol" aria-hidden="true">
                      ✓
                    </span>
                    {pickup.status}
                  </span>
                  <span className="cx-muted cx-small">
                    {shops.length === 1 ? "1 shop" : `${shops.length} shops`}
                  </span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card cx-saved" aria-labelledby="cx-saved-title">
        <div className="card-head">
          <h2 id="cx-saved-title" className="cx-title">
            Saved shops
          </h2>
          <SampleChip />
        </div>
        <ul className="cx-shops">
          {savedShops.map((shop) => (
            <li key={shop.id} className="cx-shop">
              <span
                className={`avatar avatar--${shop.tone}`}
                aria-hidden="true"
              >
                {shop.monogram}
              </span>
              <div className="cx-shop-text">
                <p className="cx-shop-name">{shop.name}</p>
                <p className="cx-muted cx-small">{shop.where}</p>
                <p className="cx-small cx-shop-why">{shop.why}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
