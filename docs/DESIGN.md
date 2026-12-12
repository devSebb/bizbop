# An Austin birthday pickup

Design for someone shopping on a phone with one hand. Lead with the cake and the florist's work. Use warm paper (#FFF9EF), dark plum (#321D32), deep green (#185442) and peach accents (#FFC7A8). Pair a sturdy serif display face with simple sans-serif controls. Use original cake and bouquet illustrations or authorized photography. Keep seller names legible at projector distance. Give both shops equal prominence in the finished bundle.

## One page, five states

1. **Storefront.** “Pecan Porch Bakes · East Austin” above a birthday cake for 12, $64. Beside the cake show “Add flowers from a neighbor” and “Keep cake only”. The latter returns to the cake card without simulating a purchase. The first opens one text field with an example, an editable form and a clear sample button. Support ordinary keyboard dictation.
2. **Buyer review.** Show a single paired composition under “Two local shops, one pickup”. Put names, item prices and quantities beside each product. The summary reads “$96 before tax · $4 under budget” with pickup day, time and location. Primary action “Request both items”. Edit budget inline. After a change explain “Petite bouquet replaces Garden. New total $88.” Require a new request.
3. **Shop review.** Keep a visible “Demo roles” switch for Buyer, Bakery and Florist. Show each seller only its own payout, minimum, unit count, handoff responsibility and approval buttons. The florist brings the wrap by 10:30 am. The bakery holds it for the 11 am pickup. A seller can edit stock and minimum before approval. Both decisions appear by shop name on the buyer view.
4. **Ready.** Show “Both shops approved this proposal” and one pickup summary. Keep “Demo · No order placed” visible. Changed facts immediately remove this state. On reload restore the same revision only if still valid.
5. **Gap.** Keep the cake and show the missing item, remaining allowance and the exact blocker. “Find Austin alternatives” opens a compact source panel with merchant, original link, excerpt, retrieval time, fit and one question. Mark “Research only · needs shop agreement”. Never show a complete bundle total or approval button here.

## Decisions made while building

- **Illustrations, not photographs.** The cake and both bouquets are original inline SVG drawings in src/components/shared/illustrations.tsx. Image generation was tried on December 12 and failed with an invalid credential. Photography can replace a drawing later through the same `Art` slot. Cake sits on a warm wash, flowers on a cool one. The Petite drawing is visibly smaller than the Garden one.
- **One screen at a time.** Storefront, request and review replace each other instead of stacking. Focus moves to the new heading after each change. Each has a text back link.
- **Demo roles in the masthead.** A labeled three-way switch stays visible on every screen. It wraps under the wordmark on a phone.
- **Display-only components.** Screens take ready-to-show text defined in src/components/view.ts. They hold no prices, totals or statuses of their own. One adapter maps the engine's output into those shapes.
- **Preview is labeled.** Until the engine is connected the review screen carries a visible Preview notice and “Request both items” is disabled with the reason beside it.
- **Tokens.** Color, type, spacing, radius, shadow and motion live as custom properties at the top of src/app/globals.css. Components use the semantic names.

## Review

At 390 × 844 stack products and keep the main action reachable without obscuring content. At 1280 × 720 use a product pair on the left and summary on the right. Check tab order, input labels, visible focus, text status alongside color, 44px targets, reduced motion and announcements for changed totals. Include real loading, no results, error, manual entry and session-only states. No fake messages, timers or sales counters.
