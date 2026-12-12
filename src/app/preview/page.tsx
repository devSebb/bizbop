"use client";

// Screen gallery for layout checks. Every value is fixed fictional sample content from
// src/components/preview.ts. Nothing here is live, matched, requested or researched.
// Remove this route together with preview.ts once the engine drives the screens.

import { BundleReview } from "@/components/bundle/BundleReview";
import { GapPanel } from "@/components/bundle/GapPanel";
import { ShopWorkspace } from "@/components/merchant/ShopWorkspace";
import {
  galleryGap,
  galleryPending,
  galleryReady,
  galleryResearch,
  galleryShopRequest,
} from "@/components/preview";

const nothing = () => {};

export default function Gallery() {
  return (
    <div className="shell">
      <header className="masthead">
        <p className="wordmark">BizBop</p>
        <p className="masthead-tagline">Screen gallery · fixed sample content · nothing here is live</p>
      </header>

      <main id="main" className="stage gallery">
        <section data-screen="pending">
          <p className="tag tag--outline">Sample · buyer, waiting on one shop</p>
          <BundleReview
            view={galleryPending}
            notice={null}
            locked={null}
            onEdit={nothing}
            onRequest={nothing}
            onBudget={nothing}
          />
        </section>

        <section data-screen="ready">
          <p className="tag tag--outline">Sample · buyer, both shops approved</p>
          <BundleReview
            view={galleryReady}
            notice={null}
            locked={null}
            onEdit={nothing}
            onRequest={nothing}
            onBudget={nothing}
          />
        </section>

        <section data-screen="gap">
          <p className="tag tag--outline">Sample · buyer, flowers missing, with placeholder research</p>
          <GapPanel view={galleryGap} research={galleryResearch} onResearch={nothing} onEdit={nothing} />
        </section>

        <section data-screen="gap-loading">
          <p className="tag tag--outline">Sample · research loading, then failing</p>
          <GapPanel view={galleryGap} research={{ state: "loading" }} onResearch={nothing} onEdit={nothing} />
          <GapPanel
            view={{ ...galleryGap, kept: null }}
            research={{ state: "error", message: "Research is unavailable right now. Your request is unchanged." }}
            onResearch={nothing}
            onEdit={nothing}
          />
        </section>

        <section data-screen="shop">
          <p className="tag tag--outline">Sample · florist reviewing a request</p>
          <ShopWorkspace
            view={galleryShopRequest}
            locked={null}
            onApprove={nothing}
            onDecline={nothing}
            onSaveOffer={nothing}
          />
        </section>
      </main>
    </div>
  );
}
