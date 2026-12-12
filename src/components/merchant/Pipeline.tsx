import type { OpportunityView } from "@/components/business";
import { type PipelineCard, type PipelineStage, pipelineFor, stages } from "@/components/sample/pipeline";
import type { ShopId } from "@/lib/contracts";

// A shop's shared orders by stage. The card marked Live is the request in this walkthrough,
// placed by the engine's own status. Every other card is fictional sample history.

// Where the live request sits on the board, or null when it is not moving (declined, blocked).
function liveCard(o: OpportunityView | null): PipelineCard | null {
  if (!o) return null;
  let stage: PipelineStage | null = null;
  if (o.stage === "needs_you" && o.canDecide) stage = "decide";
  else if (o.stage === "ready") stage = "approved";
  else if (o.stage === "waiting") stage = o.stageLabel === "Customer reviewing" ? "new" : "waiting";
  if (!stage) return null;
  const mine = o.bundle.find((line) => line.yours);
  return {
    id: "live",
    stage,
    title: o.title,
    when: o.when,
    detail: mine ? mine.name : "",
    payout: mine ? `Pays you ${mine.price}` : "",
    live: true,
  };
}

export function Pipeline({ shop, opportunity }: { shop: ShopId; opportunity: OpportunityView | null }) {
  const sample = pipelineFor(shop);
  const live = liveCard(opportunity);
  const cards = live ? [live, ...sample.cards] : sample.cards;

  return (
    <section className="card pl" aria-labelledby="pl-title">
      <div className="card-head">
        <h2 id="pl-title" className="card-title">
          Pipeline
        </h2>
        <span className="chip chip--quiet">Live request + sample data</span>
      </div>
      <p className="explain">
        Every shared order moves from left to right. The card marked Live is the request in this walkthrough and
        follows what you and your partner decide. The others are sample history.
      </p>
      <div className="pl-scroll" role="group" aria-label="Pipeline stages" tabIndex={0}>
        <ol className="pl-board">
          {stages.map((stage) => {
            const list = cards.filter((card) => card.stage === stage.id);
            const more = stage.id === "picked" ? sample.pickedMore : 0;
            return (
              <li key={stage.id} className="pl-col">
                <div className="pl-col-head">
                  <h3>{stage.label}</h3>
                  <span className="pl-count" aria-label={`${list.length + more} in this stage`}>
                    {list.length + more}
                  </span>
                </div>
                <p className="pl-col-hint">{stage.hint}</p>
                <ul className="pl-cards">
                  {list.map((card) => (
                    <li key={card.id} className={card.live ? "pl-card pl-card--live" : "pl-card"}>
                      <span className={card.live ? "pl-tag pl-tag--live" : "pl-tag pl-tag--sample"}>
                        {card.live ? "Live" : "Sample"}
                      </span>
                      <p className="pl-card-title">{card.title}</p>
                      <p className="pl-card-when">{card.when}</p>
                      <p className="pl-card-detail">{card.detail}</p>
                      <p className="pl-payout">{card.payout}</p>
                    </li>
                  ))}
                  {list.length === 0 ? <li className="pl-empty">Nothing here right now</li> : null}
                  {more > 0 ? <li className="pl-empty">and {more} more in recent shared orders below</li> : null}
                </ul>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
