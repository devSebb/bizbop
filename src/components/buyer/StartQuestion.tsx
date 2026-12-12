"use client";

import { type FormEvent, useState } from "react";

// The first thing a shopper sees: one plain question. The answer goes to Claude, which fills
// in the details for the shopper to check. Nothing is matched or sent from this screen.

export type Starter = { label: string; text: string };

type StartQuestionProps = {
  firstName: string;
  // Ready-made answers. Their text names a date, so it is only read on click, never rendered.
  starters: Starter[];
  onAsk: (text: string) => void;
};

const MAX_TEXT = 2000;

export function StartQuestion({ firstName, starters, onAsk }: StartQuestionProps) {
  const [text, setText] = useState("");

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (text.trim()) onAsk(text.trim());
  };

  return (
    <section className="ask" aria-labelledby="ask-title">
      <p className="eyebrow">Shopping in East Austin</p>
      <h1 id="ask-title" tabIndex={-1} className="ask-title">
        Hi {firstName}. What are you planning?
      </h1>
      <p className="lede ask-lede">
        Say it in a sentence. BizBop reads it, works out what two shops on your block can do together and lines
        up one pickup.
      </p>

      <form className="ask-form" onSubmit={submit}>
        <label htmlFor="ask-text" className="visually-hidden">
          What are you planning?
        </label>
        <textarea
          id="ask-text"
          rows={3}
          maxLength={MAX_TEXT}
          placeholder="A birthday for 12 next Saturday. A cake and flowers, around $100, and I can pick up in the morning."
          value={text}
          onChange={(event) => setText(event.target.value)}
        />
        <div className="ask-starters">
          <span className="hint">Or start from one of these:</span>
          {starters.map((starter) => (
            <button
              key={starter.label}
              type="button"
              className="ask-chip"
              onClick={() => setText(starter.text)}
            >
              {starter.label}
            </button>
          ))}
        </div>
        <div className="actions">
          <button type="submit" className="button" disabled={text.trim() === ""}>
            Find it on my block
          </button>
        </div>
        <p className="hint">You check every detail before anything goes to a shop.</p>
      </form>
    </section>
  );
}
