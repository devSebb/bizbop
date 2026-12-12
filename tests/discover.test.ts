import { expect, test, vi } from "vitest";
import { POST } from "@/app/api/discover/route";
import { claude, network, post } from "./offline";

const gap = { category: "flowers", area: "East Austin", date: "2026-12-19",
  pickupTime: "11:00", maxItemCents: 3600 };
const url = "https://flowers.example/wrap";
const other = "https://second.example/wrap";
const excerpt = "Wrapped bouquet $45. Store pickup only.";
const item = { index: 0, excerpt, price: "$45", restriction: "store_only", relevant: true };
const results = (...rows: object[]) => Response.json({ results: rows });

test.each(["ANTHROPIC_API_KEY", "ANTHROPIC_MODEL", "TAVILY_API_KEY"])(
  "missing %s prevents all provider calls and returns 503", async key => {
    vi.stubEnv(key, undefined);
    const res = await POST(post(gap));
    expect(res.status).toBe(503);
    expect(network).not.toHaveBeenCalled();
    expect(await res.json()).toEqual({ error: "unavailable", message: expect.any(String) });
  });

test("private offer terms or guest counts on a flower search are rejected", async () => {
  for (const extra of [{ floorCents: 2800 }, { guests: 12 }, { maxItemCents: 0 }]) {
    expect((await POST(post({ ...gap, ...extra }))).status).toBe(400);
  }
  expect(network).not.toHaveBeenCalled();
});

test("B13: Search, batched Extract and one Claude call flag price and pickup conflicts", async () => {
  network.mockResolvedValueOnce(results({ url: "http://insecure.example" }, { url },
    { url: url + "/duplicate" }, { url: other }, { url: "https://third.example" }))
    .mockResolvedValueOnce(results({ url: other, raw_content: "Shop hours: Monday 10 to 5." },
      { url, raw_content: "Wrapped bouquet  $45.\nStore pickup only." }))
    .mockResolvedValueOnce(claude({ items: [item, { ...item, index: 1 }] }));
  const res = await POST(post(gap));
  expect(res.status).toBe(200);
  const { leads } = await res.json();
  expect(leads).toHaveLength(2);
  expect(leads[0]).toMatchObject({ url, excerpt, basis: "extract", observedPriceCents: 4500,
    fit: "conflict", reason: expect.stringMatching(/\$45.*\$36.*another stop/) });
  expect(leads[1]).toMatchObject({ url: other, excerpt: null, observedPriceCents: null, fit: "check" });
  expect(network).toHaveBeenCalledTimes(3);
  const [search, extract] = network.mock.calls;
  expect(search[0]).toBe("https://api.tavily.com/search");
  expect(JSON.parse(String(search[1]?.body))).toEqual({
    query: "Austin TX wrapped bouquet florist shop price local pickup", max_results: 5, search_depth: "basic",
  });
  expect(extract[0]).toBe("https://api.tavily.com/extract");
  expect(JSON.parse(String(extract[1]?.body)).urls).toEqual([url, other]);
});
