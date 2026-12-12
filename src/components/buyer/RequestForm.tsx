import type { FormEvent } from "react";
import type { BriefFields } from "@/components/view";

type RequestFormProps = {
  text: string;
  fields: BriefFields;
  exampleText: string;
  // "Confirm details" once the engine uses them. The preview names what it really does.
  confirmLabel: string;
  onText: (text: string) => void;
  onFields: (fields: BriefFields) => void;
  onUseExample: () => void;
  onConfirm: () => void;
  onBack: () => void;
};

const MAX_TEXT = 2000;

export function RequestForm({
  text,
  fields,
  exampleText,
  confirmLabel,
  onText,
  onFields,
  onUseExample,
  onConfirm,
  onBack,
}: RequestFormProps) {
  const set = <K extends keyof BriefFields>(key: K, value: BriefFields[K]) => onFields({ ...fields, [key]: value });

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    onConfirm();
  };

  return (
    <section className="request" aria-labelledby="request-title">
      <button type="button" className="back-link" onClick={onBack}>
        ← Back to the cake
      </button>
      <h1 id="request-title" tabIndex={-1} className="section-title">
        Tell us about the celebration
      </h1>

      <form className="request-form" onSubmit={submit}>
        <div className="field">
          <label htmlFor="request-text">Your request, in your own words</label>
          <textarea
            id="request-text"
            rows={4}
            maxLength={MAX_TEXT}
            value={text}
            onChange={(event) => onText(event.target.value)}
            aria-describedby="request-example"
          />
          <div className="example" id="request-example">
            <p>
              <span className="example-label">Fictional example</span> “{exampleText}”
            </p>
            <button type="button" className="button button--quiet button--small" onClick={onUseExample}>
              Use the example
            </button>
          </div>
        </div>

        <fieldset className="details">
          <legend>Check the details</legend>

          <div className="details-grid">
            <div className="field">
              <label htmlFor="brief-guests">Guests</label>
              <input
                id="brief-guests"
                inputMode="numeric"
                autoComplete="off"
                value={fields.guests}
                onChange={(event) => set("guests", event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="brief-budget">Budget before tax (USD)</label>
              <input
                id="brief-budget"
                inputMode="decimal"
                autoComplete="off"
                value={fields.budget}
                onChange={(event) => set("budget", event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="brief-date">Pickup date</label>
              <input
                id="brief-date"
                type="date"
                value={fields.date}
                onChange={(event) => set("date", event.target.value)}
              />
            </div>
            <div className="field">
              <label htmlFor="brief-time">Pickup time</label>
              <input
                id="brief-time"
                type="time"
                value={fields.pickupTime}
                onChange={(event) => set("pickupTime", event.target.value)}
              />
            </div>
            <div className="field field--wide">
              <label htmlFor="brief-area">Area</label>
              <input
                id="brief-area"
                autoComplete="off"
                value={fields.area}
                onChange={(event) => set("area", event.target.value)}
              />
            </div>
          </div>

          <div className="checks">
            <label className="check">
              <input
                type="checkbox"
                checked={fields.wantsCake}
                onChange={(event) => set("wantsCake", event.target.checked)}
              />
              <span>Cake</span>
            </label>
            <label className="check">
              <input
                type="checkbox"
                checked={fields.wantsFlowers}
                onChange={(event) => set("wantsFlowers", event.target.checked)}
              />
              <span>Flowers</span>
            </label>
          </div>
        </fieldset>

        <div className="actions">
          <button type="submit" className="button">
            {confirmLabel}
          </button>
        </div>
      </form>
    </section>
  );
}
