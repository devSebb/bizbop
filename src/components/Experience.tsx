"use client";

import { useEffect, useRef, useState } from "react";
import { RequestForm } from "@/components/buyer/RequestForm";
import { BundleReview } from "@/components/bundle/BundleReview";
import { ShopWorkspace } from "@/components/merchant/ShopWorkspace";
import {
  emptyFields,
  exampleFields,
  exampleText,
  parseOff,
  previewLock,
  previewNotice,
  referenceReview,
  shops,
  storefront,
} from "@/components/preview";
import { DemoRoles } from "@/components/shared/DemoRoles";
import { Storefront } from "@/components/storefront/Storefront";
import type { BriefFields, Role } from "@/components/view";

type BuyerStep = "storefront" | "request" | "review";

const nothing = () => {};

// Screen orchestration only: which role and which step is showing, plus unconfirmed form text.
// No prices, eligibility or approvals are decided here. J3 swaps the preview data for the engine.
export function Experience() {
  const [role, setRole] = useState<Role>("buyer");
  const [step, setStep] = useState<BuyerStep>("storefront");
  const [cakeOnly, setCakeOnly] = useState(false);
  const [text, setText] = useState("");
  const [fields, setFields] = useState<BriefFields>(emptyFields);

  const main = useRef<HTMLElement>(null);
  const shownStep = useRef<BuyerStep>(step);

  // Move focus to the new screen's heading when the buyer step changes.
  // Role changes leave focus on the radio group so arrow keys keep working.
  useEffect(() => {
    if (shownStep.current === step) return;
    shownStep.current = step;
    main.current?.querySelector<HTMLElement>("h1")?.focus();
  }, [step]);

  const go = (next: BuyerStep) => {
    setCakeOnly(false);
    setStep(next);
  };

  return (
    <div className="shell">
      <header className="masthead">
        <div className="masthead-brand">
          <p className="wordmark">BizBop</p>
          <p className="masthead-tagline">Shop the neighborhood. Pick up once.</p>
        </div>
        <DemoRoles role={role} onChange={setRole} />
      </header>

      <main id="main" ref={main} className="stage">
        {role === "buyer" && step === "storefront" ? (
          <Storefront
            {...storefront}
            cakeOnly={cakeOnly}
            onAddFlowers={() => go("request")}
            onKeepCakeOnly={() => setCakeOnly(true)}
          />
        ) : null}

        {role === "buyer" && step === "request" ? (
          <RequestForm
            text={text}
            fields={fields}
            exampleText={exampleText}
            confirmLabel="View the reference bundle"
            parse={parseOff}
            problems={[]}
            onText={setText}
            onFields={setFields}
            onUseExample={() => {
              setText(exampleText);
              setFields(exampleFields);
            }}
            onParse={nothing}
            onConfirm={() => go("review")}
            onBack={() => go("storefront")}
          />
        ) : null}

        {role === "buyer" && step === "review" ? (
          <BundleReview
            view={referenceReview}
            notice={previewNotice}
            locked={previewLock}
            onEdit={() => go("request")}
            onRequest={nothing}
            onBudget={nothing}
          />
        ) : null}

        {role !== "buyer" ? (
          <ShopWorkspace
            view={shops[role]}
            locked={previewLock}
            onApprove={nothing}
            onDecline={nothing}
            onSaveOffer={nothing}
          />
        ) : null}
      </main>

      <footer className="site-footer">
        <p className="demo-note">
          <strong>Demo · No order placed.</strong> Shops, prices and approvals are fictional.
        </p>
      </footer>
    </div>
  );
}
