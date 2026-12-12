import { Art } from "@/components/shared/illustrations";
import type { ProposalView } from "@/components/view";

type BundleReviewProps = {
  proposal: ProposalView;
  notice: string | null;
  onEdit: () => void;
};

export function BundleReview({ proposal, notice, onEdit }: BundleReviewProps) {
  return (
    <section className="review" aria-labelledby="review-title">
      <button type="button" className="back-link" onClick={onEdit}>
        ← Edit details
      </button>

      {/* The heading takes focus on entry. The notice follows it and is tied to it,
          so the warning is read and seen before any total. */}
      <h1
        id="review-title"
        tabIndex={-1}
        className="section-title"
        aria-describedby={notice ? "review-notice" : undefined}
      >
        Two local shops, one pickup.
      </h1>

      {notice ? (
        <p className="notice" id="review-notice">
          <strong>Preview.</strong> {notice}
        </p>
      ) : null}

      <div className="review-layout">
        <ul className="pair" aria-label="Items in this proposal">
          {proposal.items.map((item) => (
            <li key={item.id} className="pair-item">
              <div className="art-frame">
                <Art name={item.art} />
              </div>
              <p className="pair-shop">{item.shop}</p>
              <p className="pair-name">{item.name}</p>
              <p className="pair-meta">
                <span className="pair-price">{item.price}</span>
                <span className="pair-quantity">{item.quantity}</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="summary">
          <p className="summary-total" aria-live="polite">
            {proposal.total} · {proposal.budgetNote}
          </p>

          <dl className="summary-facts">
            <div>
              <dt>Pickup</dt>
              <dd>
                {proposal.pickup.day} at {proposal.pickup.time}
              </dd>
            </div>
            <div>
              <dt>Where</dt>
              <dd>{proposal.pickup.place}</dd>
            </div>
            <div>
              <dt>Handoff</dt>
              <dd>{proposal.pickup.handoff}</dd>
            </div>
          </dl>

          <div className="actions">
            <button type="button" className="button" disabled aria-describedby="request-pending">
              Request both items
            </button>
          </div>
          <p className="hint" id="request-pending">
            Requests and shop approvals switch on when the matching engine is connected.
          </p>
        </div>
      </div>
    </section>
  );
}
