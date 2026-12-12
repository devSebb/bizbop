import Link from "next/link";
import type { Account } from "@/components/accounts";
import type { GuideView } from "@/components/guide";

// The strip at the top of every account: who you are here, the three steps of the walkthrough
// and what to do next. Display only. The wording comes from guideView.
export function Guide({ account, view, wide = false }: { account: Account; view: GuideView; wide?: boolean }) {
  return (
    <div className={wide ? "guide-wrap guide-wrap--wide" : "guide-wrap"}>
      <section className={`guide guide--${view.tone}`} aria-label="Who you are and what to do next">
        <div className="guide-who">
          <span className={`avatar avatar--large avatar--${account.tone}`} aria-hidden="true">
            {account.initials}
          </span>
          <div>
            <p className="guide-name">
              You are {account.person}
              <span className="guide-role">
                {account.id === "buyer" ? `Customer · ${account.area}` : `Owner · ${account.business}`}
              </span>
            </p>
            <p className="guide-about">{account.about}</p>
            <p className="hint">{account.can}</p>
          </div>
        </div>

        <div className="guide-flow">
          <ol className="guide-steps" aria-label="Steps">
            {view.steps.map((step, index) => (
              <li
                key={step.label}
                className={`guide-step guide-step--${step.state}`}
                aria-current={step.state === "now" ? "step" : undefined}
              >
                <span className="guide-num" aria-hidden="true">
                  {step.state === "done" ? "✓" : index + 1}
                </span>
                <span>
                  {step.label}
                  <span className="visually-hidden">
                    {step.state === "done" ? " (done)" : step.state === "now" ? " (current step)" : ""}
                  </span>
                </span>
              </li>
            ))}
          </ol>

          <div className="guide-now" role="status">
            <p>
              <strong>{view.title}.</strong> {view.text}
            </p>
            {view.links.length > 0 ? (
              <div className="guide-links">
                {view.links.map((link) => (
                  <Link key={link.href} className="button button--small" href={link.href}>
                    {link.label}
                  </Link>
                ))}
              </div>
            ) : null}
          </div>
        </div>
      </section>
    </div>
  );
}
