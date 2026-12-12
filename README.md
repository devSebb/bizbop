# BizBop · Austin

**One birthday request. Two neighborhood shops. One pickup.**

A buyer asks an Austin bakery for cake and flowers. BizBop brings a neighboring florist into the sale, checks the buyer's budget against both shops' terms and assembles a proposal they can approve together. A shop can reach another shop's customers without running a new ad campaign.

This PR contains the plan only. No app or live checks exist yet.

## Start here

1. Read [the product decision](docs/PRODUCT.md) and [90-second demo](docs/DEMO.md). The reference bundle is $96. At a $90 cap it becomes $88 with a smaller bouquet, pending fresh approval.
2. Open [the two-machine setup and Claude Code prompts](docs/PAIR.md). Confirm both builders are on the same commit. Juan owns the experience and integration. Sebastian owns the matching logic and APIs.
3. Use [the contract](docs/CONTRACT.md) for shared behavior, [architecture](ARCHITECTURE.md) for implementation, [design](docs/DESIGN.md) for the screens and [acceptance cases](docs/EVALS.md) for proof.
4. Update [Juan's log](docs/JUAN.md) or [Sebastian's log](docs/SEBASTIAN.md) after each task. Put integrated release evidence in [the demo record](docs/DEMO.md).

## What changed

| Previous plan | Austin build |
|---|---|
| A florist researches venues | A bakery brings a florist into an existing birthday inquiry |
| One seller drafts a quote | A buyer and two shops review the same version of a bundle |
| A venue rule changes a reply | Availability, budget and minimum payouts change the offer |
| Generic lead discovery | Tavily researches a missing local item and Claude explains whether a lead fits |
| Broad automation roadmap | Save one proposal and its decisions in one browser |

The [Main Street challenge](https://github.com/lakshyaag-tavily/tavily-hackathon-starter/blob/main/IDEAS.md#build-day-challenge-and-tracks) fits finding customers through local partnerships. The [Austin host schedule](https://luma.com/claude-s10y) lists 11:20 am to 3 pm CT on December 12, 2026. Confirm any host changes. Use the remaining time, up to 220 minutes.
