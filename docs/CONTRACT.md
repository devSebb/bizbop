# Bundle contract v1

## Engine answers for the experience lane

1. Accepted. Confirmed Brief requires fulfillment of pickup or delivery. Parsed fields allow null. Only pickup is eligible. Use parseBriefFields(form).success or .error on the manual pickup form and preserve fulfillment on parsed requests.
2. Accepted. Plan.previewOfferIds holds any retained item. It never contributes to a blocked subtotal.
3. Accepted. Plan.allowanceCents is null unless research is possible. Pass discoveryFor(workspace, today) directly to /api/discover when non-null.
4. Accepted. The cake query includes guests. The flower query omits guests.
5. Accepted. Exact HH:mm pickup and sufficient advance notice are required. Both failures use the pickup gap with different reasons.
6. Accepted. Pass the Austin day explicitly. For the December 19 fixture, December 17 meets notice and December 18 does not.
7. Accepted. Cake-only exits without dispatching an event or changing the proposal.
8. Accepted. Use offersFor(workspace, viewer) from bundle.ts. Only the owning shop sees floorCents and variableCostCents. Demo projections are not access control.

Imports from @/lib/contracts include Brief, Workspace, Plan, Offer, ShopId, OfferId, BundleEvent, workspaceSchema, briefSchema, parseMoney and parseBriefFields. Import makeDemo, sampleBrief, austinToday and shops from @/lib/fixtures. Import plan, transition, discoveryFor and offersFor from @/lib/bundle.

**Florist goal.** The fixture adds minContributionCents = 1000 on Workspace and estimated variableCostCents of 1900 on Garden and 1400 on Petite including handoff. Both payout floor and minimum contribution must pass. Unknown florist costs prevent a quote. A setGoal event takes revision and minContributionCents. A seller can explicitly revise variableCostCents through updateOffer. Goal and cost edits clear stale approvals. Keep these fields private to the florist. No actual earnings are recorded.

This file owns the shared names, fixture, arithmetic and transitions. Sebastian publishes src/lib/contracts.ts, src/lib/fixtures.ts and src/lib/bundle.ts. Juan imports those modules directly. Keep pure functions free of browser and provider dependencies.

## Reference data

Fictional Austin shops. USD integer cents throughout. Times are Austin local in America/Chicago. Use YYYY-MM-DD for valid local dates, HH:mm for wall times and UTC ISO timestamps for logs. Tests inject today = 2026-12-12. The fixture pickup is 2026-12-19 at 11:00 in East Austin at the bakery. Both shops allow this window and require two calendar days of notice. The florist agrees to bring the flowers by 10:30. No separate transfer charge, commission or discount. The buyer cap applies to the merchandise subtotal before tax.

| Offer id | Shop id and display name | Item | Price cents | Minimum payout cents | Available units |
|---|---|---|---:|---:|---:|
| cake12 | bakery · Pecan Porch Bakes | Birthday cake serving 12 | 6400 | 6000 | 2 |
| garden | florist · Juniper Stem Studio | Garden bouquet | 3200 | 2800 | 1 |
| petite | florist · Juniper Stem Studio | Petite bouquet | 2400 | 2200 | 1 |

- Brief = {guests, budgetCents, date, pickupTime, area, wantsCake, wantsFlowers}. Guests and budget are positive safe integers. Area is a string. Wants fields are booleans. Parse money from decimal strings with at most two fractional digits. Missing fields are null until confirmed. A guest count never sets bouquet quantity. Demo supports one cake and one bouquet.
- Offer = {id, shopId, name, priceCents, floorCents, available, date, pickupTime, pickupShopId, leadDays, handoffConfirmed, serves}. Copy fixture terms into each offer. pickupShopId is bakery. Handoff starts true. Serves is 12 for the cake and null for flowers. Available and leadDays are nonnegative safe integers. Prices and floors are positive safe integers. Reject unsafe sums.
- Workspace = {version:1, revision, brief, offers, excludedShopIds, requestedRevision, approvals, activity}. Initial revision 0, brief null, three offers, empty exclusions, requestedRevision null, approvals {bakery:null, florist:null}. Each approval is null or an approved revision number. Keep the most recent 20 {at, revision, event, shopId} entries, with nullable shopId. No raw messages, keys or hidden model reasoning.
- Plan = {status, revision, offerIds, subtotalCents, remainingCents, reasons, gap}. Status is edit, blocked, proposed, pending or ready. Gap is cake, flowers, budget, pickup or null. Reasons are short factual strings. For edit or blocked keep offerIds empty and both amounts null. An available cake may be previewed separately, never inside a partial total presented as complete.

## Pure exports

Export makeDemo(today) from fixtures.ts with the reference data for the fixed test clock. For a later rehearsal, derive pickup as today plus seven calendar days in all offers and the sample brief and display the actual date. Start with no active brief. Export sampleBrief(today) for the example. Export plan(workspace, today) and transition(workspace, event, today) from bundle.ts. Return a new workspace for accepted events. Invalid input stays in the form. Ignore duplicate and stale events without changing history.

1. Require a complete, buyer-confirmed brief. Show edit for unknown facts or unsupported requests such as delivery, other areas or a single category. Keep the original request editable. Never convert delivery to pickup. Cake-only exits the bundle flow. A complete pickup request for an unavailable slot returns blocked with a pickup gap.
2. For East Austin, compare trimmed case-insensitive area, exact date and time, common bakery pickup, confirmed handoff and notice (date ≥ today + leadDays). Remove excluded shops, unavailable units, payouts below the floor and cakes serving fewer than guests. Each payout equals the offer price. Do not expose floors to buyers.
3. Enumerate one eligible cake plus one eligible bouquet from distinct shops. Prefer garden, then petite, within the cap including exact equality. Return subtotal = sum of prices and remaining = budget − subtotal. Explain any smaller selection. If no pair fits, surface the first applicable gap in this order — pickup incompatibility or notice, missing cake, missing flowers, budget. Distinguish no stock from a price constraint. Never increase a cap or lower a floor automatically.
4. Return proposed for a valid pair before buyer request. Pending requires requestedRevision equal to revision and fewer than two current approvals. Ready requires the request and both approvals to match this revision and the pair to remain valid. Recompute before transitions and on reload. A stale or invalid pair cannot be ready.

## Events

| Event payload | Effect |
|---|---|
| {type:'confirm', brief} | Commit changed buyer details. Keep prior exclusions. Start a new revision |
| {type:'updateOffer', shopId, offerId, patch, revision} | Check current revision and item ownership. A seller may update available, floorCents or handoffConfirmed on its own item. A material change starts a new revision |
| {type:'request', revision} | Proposed only. Store current requestedRevision |
| {type:'approve', shopId, revision} | Pending only. Record this participating shop's approval once |
| {type:'decline', shopId, revision} | Pending only. Exclude this shop for this inquiry including all its items, then start a new revision |
| {type:'reset'} | After confirmation restore demo defaults, clear approvals and history, advance revision and cancel in-flight work |

Starting a new revision increments revision once, clears requestedRevision and both approvals, then recalculates. Identical edits do nothing. Disable request, approval and pickup summary while edits are uncommitted. Declines persist until reset. No event decrements stock. Research never changes offers or decisions.

## HTTP boundary

- POST /api/brief receives {text, today}. Return {fields, question} where fields is a nullable-field Brief and question is a string or null. Resolve relative dates against the supplied Austin date. Treat ambiguous dates or missing budget basis as a question. Capture unsupported conditions in question for review. Never assume missing terms. Client requires explicit confirmation.
- POST /api/discover receives {category:'flowers'|'cake', area:'East Austin', date, pickupTime, maxItemCents}. Only send after user requests research for a missing category or over-budget pair. For a flower or budget gap research flowers using cap minus eligible cake price, e.g. 10000 − 6400 = 3600. For a cake gap subtract the cheapest eligible bouquet. If the required complement is ineligible or remainder is nonpositive, ask to revise instead.
- Return {leads:[{name, url, retrievedAt, basis, excerpt, observedPriceCents, fit, reason}]}. Basis is extract or search. Price may be null. Fit is check or conflict. Each HTTPS URL belongs to that result. For unsupported details keep unknowns visible. Empty results return 200 with an empty array. No web lead enters the approved catalog.
- Both routes return {error,message} for 400 invalid input, 503 unavailable or 504 timeout. Keep provider details server-side. Tag requests client-side with revision and a unique request token. Discard superseded responses, including after reset.
