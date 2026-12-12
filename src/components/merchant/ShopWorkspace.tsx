"use client";

import { type FormEvent, useEffect, useState } from "react";
import { Art } from "@/components/shared/illustrations";
import type { OfferDraft, ShopOfferView, ShopView } from "@/components/view";

type ShopWorkspaceProps = {
  view: ShopView;
  // When set, decisions and term edits are off and this sentence says why.
  locked: string | null;
  problem: string | null;
  onApprove: () => void;
  onDecline: () => void;
  onSaveOffer: (offerId: string, draft: OfferDraft) => void;
};

const savedDraft = (offer: ShopOfferView): OfferDraft => ({
  units: offer.unitsValue,
  minimum: offer.minimumValue,
  handoff: offer.handoff,
});

const differs = (draft: OfferDraft, offer: ShopOfferView) =>
  draft.units.trim() !== offer.unitsValue || draft.minimum.trim() !== offer.minimumValue || draft.handoff !== offer.handoff;

function OfferTerms({
  offer,
  draft,
  locked,
  onDraft,
  onSave,
}: {
  offer: ShopOfferView;
  draft: OfferDraft;
  locked: boolean;
  onDraft: (draft: OfferDraft) => void;
  onSave: () => void;
}) {
  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onSave();
  };

  return (
    <li className="term">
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

        {locked ? null : (
          <form className="term-form" onSubmit={submit}>
            <div className="field">
              <label htmlFor={`units-${offer.id}`}>Available units</label>
              <input
                id={`units-${offer.id}`}
                inputMode="numeric"
                autoComplete="off"
                value={draft.units}
                onChange={(event) => onDraft({ ...draft, units: event.target.value })}
              />
            </div>
            <div className="field">
              <label htmlFor={`minimum-${offer.id}`}>Minimum payout (USD)</label>
              <input
                id={`minimum-${offer.id}`}
                inputMode="decimal"
                autoComplete="off"
                value={draft.minimum}
                onChange={(event) => onDraft({ ...draft, minimum: event.target.value })}
              />
            </div>
            <label className="check">
              <input
                type="checkbox"
                checked={draft.handoff}
                onChange={(event) => onDraft({ ...draft, handoff: event.target.checked })}
              />
              <span>Handoff confirmed</span>
            </label>
            <button type="submit" className="button button--quiet button--small">
              Save terms
            </button>
          </form>
        )}
      </div>
    </li>
  );
}

// One shared review surface for both shops. It only ever receives its own shop's terms,
// so a minimum payout is never rendered in the buyer view or in the other shop's view.
export function ShopWorkspace({ view, locked, problem, onApprove, onDecline, onSaveOffer }: ShopWorkspaceProps) {
  const { request } = view;
  const [drafts, setDrafts] = useState<Record<string, OfferDraft>>({});

  // Saved terms changed (a save went through, a reset, another version): drop the drafts.
  const saved = view.offers.map((o) => `${o.id}:${o.unitsValue}:${o.minimumValue}:${o.handoff}`).join("|");
  useEffect(() => {
    setDrafts({});
  }, [saved]);

  const draftFor = (offer: ShopOfferView) => drafts[offer.id] ?? savedDraft(offer);
  // Unsaved edits mean the terms on screen are not the terms being approved.
  const dirty = view.offers.some((offer) => differs(draftFor(offer), offer));
  const blocked = locked !== null || dirty;

  return (
    <section className="shop" aria-labelledby="shop-title">
      <p className="eyebrow">
        {view.shop} · {view.place}
      </p>
      <h1 id="shop-title" tabIndex={-1} className="section-title">
        {view.headline}
      </h1>
      <p className="lede">{view.detail}</p>

      {request ? (
        <div className="opportunity">
          <p className="tag">{request.source}</p>
          <dl className="opportunity-facts">
            <div>
              <dt>Your item</dt>
              <dd>{request.item}</dd>
            </div>
            <div>
              <dt>Proposed payout</dt>
              <dd>{request.payout}</dd>
            </div>
            <div>
              <dt>Your minimum payout</dt>
              <dd>{request.minimum}</dd>
            </div>
            <div>
              <dt>Pickup</dt>
              <dd>{request.pickup}</dd>
            </div>
          </dl>
          <p className="opportunity-partner">{request.partner}</p>

          {dirty ? (
            <p className="summary-state" role="status">
              You have unsaved term edits below. Save or undo them before deciding on this version.
            </p>
          ) : request.decided ? (
            <p className="summary-state" role="status">
              You approved this version.
            </p>
          ) : null}

          {request.decided && !dirty ? null : (
            <div className="actions">
              {request.decided ? null : (
                <>
                  <button type="button" className="button" onClick={onApprove} disabled={blocked}>
                    Approve this version
                  </button>
                  <button type="button" className="button button--quiet" onClick={onDecline} disabled={blocked}>
                    Decline
                  </button>
                </>
              )}
            </div>
          )}
        </div>
      ) : null}

      <h2 className="subhead">Your terms for this pickup</h2>
      <ul className="terms">
        {view.offers.map((offer) => (
          <OfferTerms
            key={offer.id}
            offer={offer}
            draft={draftFor(offer)}
            locked={locked !== null}
            onDraft={(draft) => setDrafts((before) => ({ ...before, [offer.id]: draft }))}
            onSave={() => onSaveOffer(offer.id, draftFor(offer))}
          />
        ))}
      </ul>

      {dirty ? (
        <div className="actions">
          <button type="button" className="button button--quiet button--small" onClick={() => setDrafts({})}>
            Undo term edits
          </button>
        </div>
      ) : null}

      <p className="form-error" role="alert">
        {problem ?? ""}
      </p>

      <h2 className="subhead">Your part of the handoff</h2>
      <p className="handoff">{view.responsibility}</p>

      <p className="hint">
        {locked ?? "Only this shop sees its minimum payout."} Shop views are a simulation in this browser.
      </p>
    </section>
  );
}
