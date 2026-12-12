// Sample history, stats, profile and partners for the shop owner pages.
// Presentational only: fictional content from components/sample/shop.ts, no state and no data fetching.

import type { ShopId } from "@/lib/contracts";
import { formatCents, formatTime } from "@/components/format";
import {
  type Kpi,
  partnerStatusLabel,
  pickupStatusLabel,
  sampleLabel,
  shopSamples,
} from "@/components/sample/shop";

// "2026-12-17" to its parts, formatted in UTC because it is a wall date.
function dayParts(date: string) {
  const [year, month, day] = date.split("-").map(Number);
  if (!year || !month || !day) return { weekday: "", day: date, month: "", short: date };
  const when = new Date(Date.UTC(year, month - 1, day));
  const part = (options: Intl.DateTimeFormatOptions) =>
    new Intl.DateTimeFormat("en-US", { ...options, timeZone: "UTC" }).format(when);
  return {
    weekday: part({ weekday: "short" }),
    day: part({ day: "numeric" }),
    month: part({ month: "short" }),
    short: part({ weekday: "short", month: "short", day: "numeric" }),
  };
}

function kpiValue(kpi: Kpi): string {
  return kpi.unit === "cents" ? formatCents(kpi.value) : String(kpi.value);
}

function SampleLabel() {
  return <span className="sx-sample">{sampleLabel}</span>;
}

export function ShopStats({ shop }: { shop: ShopId }) {
  const data = shopSamples[shop];
  return (
    <section className="sx-stats" aria-label="Last 30 days, sample data">
      <div className="sx-stats-head">
        <p className="eyebrow">Last 30 days</p>
        <SampleLabel />
      </div>
      <ul className="sx-kpis">
        {data.stats.map((kpi) => (
          <li key={kpi.id} className={`sx-kpi sx-kpi--${kpi.tone}`}>
            <p className="sx-kpi-value">{kpiValue(kpi)}</p>
            <p className="sx-kpi-label">{kpi.label}</p>
            <p className="sx-kpi-note">{kpi.note}</p>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function ShopHistory({ shop }: { shop: ShopId }) {
  const data = shopSamples[shop];
  const pickupsId = `sx-${shop}-pickups-title`;
  const ordersId = `sx-${shop}-orders-title`;
  const captionId = `sx-${shop}-orders-caption`;
  const showBundle = data.orders.some((order) => order.bundleCents !== null);
  const total = data.orders.reduce((sum, order) => sum + order.payoutCents, 0);

  return (
    <div className="sx-stack">
      <section className="card sx-card" aria-labelledby={pickupsId}>
        <div className="card-head">
          <h2 id={pickupsId} className="card-title">
            Upcoming pickups
          </h2>
          <SampleLabel />
        </div>
        <ol className="sx-pickups">
          {data.upcoming.map((pickup) => {
            const day = dayParts(pickup.date);
            const status = pickupStatusLabel[pickup.status];
            return (
              <li key={pickup.id} className="sx-pickup">
                <time className="sx-day" dateTime={`${pickup.date}T${pickup.time}`}>
                  <span className="sx-day-week">{day.weekday}</span>
                  <span className="sx-day-num">{day.day}</span>
                  <span className="sx-day-month">{day.month}</span>
                </time>
                <div className="sx-pickup-body">
                  <p className="sx-pickup-what">{pickup.items}</p>
                  <p className="sx-pickup-meta">
                    {formatTime(pickup.time)} · {data.pickupWhere} · for {pickup.customer}
                  </p>
                </div>
                <div className="sx-pickup-end">
                  <span className={`sx-status sx-status--${pickup.status}`}>
                    <span aria-hidden="true">{status.symbol}</span> {status.text}
                  </span>
                  <span className="sx-pay">Your payout {formatCents(pickup.payoutCents)}</span>
                </div>
              </li>
            );
          })}
        </ol>
      </section>

      <section className="card sx-card" aria-labelledby={ordersId}>
        <div className="card-head">
          <h2 id={ordersId} className="card-title">
            Recent shared orders
          </h2>
          <SampleLabel />
        </div>
        <div className="sx-table-wrap" role="region" aria-labelledby={captionId} tabIndex={0}>
          <table className="sx-table">
            <caption id={captionId} className="visually-hidden">
              Recent shared orders for {data.name}, newest first. Sample data.
            </caption>
            <thead>
              <tr>
                <th scope="col">Date</th>
                <th scope="col">Customer</th>
                <th scope="col">Items</th>
                <th scope="col" className="sx-num">
                  Your payout
                </th>
                <th scope="col">Status</th>
              </tr>
            </thead>
            <tbody>
              {data.orders.map((order) => (
                <tr key={order.id}>
                  <td className="sx-nowrap">
                    <time dateTime={order.date}>{dayParts(order.date).short}</time>
                  </td>
                  <td className="sx-nowrap">{order.customer}</td>
                  <td>
                    <span className="sx-cell-main">{order.items}</span>
                    {showBundle && order.bundleCents !== null ? (
                      <span className="sx-cell-sub">Bundle {formatCents(order.bundleCents)}</span>
                    ) : null}
                  </td>
                  <td className="sx-num">{formatCents(order.payoutCents)}</td>
                  <td>
                    <span className="sx-paid">
                      <span aria-hidden="true">✓</span> {order.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
            <tfoot>
              <tr>
                <th scope="row" colSpan={3}>
                  Total for these {data.orders.length} orders
                </th>
                <td className="sx-num">{formatCents(total)}</td>
                <td />
              </tr>
            </tfoot>
          </table>
        </div>
      </section>
    </div>
  );
}

export function ShopSide({ shop }: { shop: ShopId }) {
  const data = shopSamples[shop];
  const { profile } = data;
  const profileId = `sx-${shop}-profile-title`;
  const partnersId = `sx-${shop}-partners-title`;
  const quotesId = `sx-${shop}-quotes-title`;

  return (
    <div className="sx-stack">
      <section className="card sx-card" aria-labelledby={profileId}>
        <div className="card-head">
          <h2 id={profileId} className="card-title">
            Shop profile
          </h2>
          <SampleLabel />
        </div>
        <div className="sx-owner">
          <span className={`avatar avatar--${profile.tone}`} aria-hidden="true">
            {profile.monogram}
          </span>
          <div>
            <p className="sx-owner-name">{profile.owner}</p>
            <p className="sx-owner-role">
              {profile.role} · {data.name}
            </p>
          </div>
        </div>
        <p className="sx-about">{profile.about}</p>
        <dl className="sx-facts">
          {profile.facts.map((fact) => (
            <div key={fact.label}>
              <dt>{fact.label}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="card sx-card" aria-labelledby={partnersId}>
        <div className="card-head">
          <h2 id={partnersId} className="card-title">
            Partner shops
          </h2>
          <SampleLabel />
        </div>
        <ul className="sx-partners">
          {data.partners.map((partner) => {
            const status = partnerStatusLabel[partner.status];
            return (
              <li key={partner.id} className={`sx-partner sx-partner--${partner.status}`}>
                <span className={`avatar avatar--${partner.tone}`} aria-hidden="true">
                  {partner.monogram}
                </span>
                <div className="sx-partner-body">
                  <p className="sx-partner-name">{partner.name}</p>
                  <p className="sx-partner-kind">{partner.kind}</p>
                  <span className={`sx-status sx-status--${partner.status}`}>
                    <span aria-hidden="true">{status.symbol}</span> {status.text}
                  </span>
                </div>
              </li>
            );
          })}
        </ul>
      </section>

      <section className="card sx-card" aria-labelledby={quotesId}>
        <div className="card-head">
          <h2 id={quotesId} className="card-title">
            What customers said
          </h2>
          <SampleLabel />
        </div>
        <ul className="sx-quotes">
          {data.quotes.map((quote) => (
            <li key={quote.id}>
              <figure className="sx-quote">
                <span className="sx-quote-mark" aria-hidden="true">
                  “
                </span>
                <blockquote>
                  <p>{quote.text}</p>
                </blockquote>
                <figcaption>
                  {quote.name} · {quote.order}
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
