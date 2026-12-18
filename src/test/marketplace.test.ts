import { describe, expect, it } from "vitest";
import { SKINS, checkout, filterSkins } from "@/lib/marketplace";

const byId = (id: number) => {
  const s = SKINS.find((x) => x.id === id);
  if (!s) throw new Error("missing skin");
  return s;
};

describe("checkout", () => {
  it("deducts the cart total and moves items to the inventory", () => {
    const r = checkout(1450, [byId(1), byId(8)], [], true);
    expect(r).toMatchObject({ ok: true, balance: 1062 });
    if (r.ok) expect(r.inventory.map((s) => s.id)).toEqual([1, 8]);
  });

  it("refuses when the balance does not cover the cart", () => {
    expect(checkout(1450, [byId(13), byId(3)], [], true)).toEqual({ ok: false, reason: "insufficient" });
  });

  it("refuses visitors who are not signed in", () => {
    expect(checkout(1450, [byId(8)], [], false)).toEqual({ ok: false, reason: "signed-out" });
  });

  it("refuses an empty cart", () => {
    expect(checkout(1450, [], [], true)).toEqual({ ok: false, reason: "empty" });
  });
});

describe("filterSkins", () => {
  it("filters by game and sorts by price", () => {
    const list = filterSkins(SKINS, { game: "CS2", rarity: "All", search: "", sort: "price-asc" });
    expect(list.map((s) => s.price)).toEqual([290, 349, 620]);
  });
});
