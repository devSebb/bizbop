import { expect, test } from "vitest";
import { accountIds } from "@/components/accounts";
import { businesses } from "@/components/landing/showcase";

test("exactly the bakery and the florist listings open a sample account", () => {
  const open = businesses.flatMap((business) => (business.shopId ? [business.shopId] : []));
  expect(open).toEqual(["bakery", "florist"]);
  for (const shop of open) expect(accountIds).toContain(shop);
  expect(new Set(businesses.map((business) => business.id)).size).toBe(businesses.length);
});
