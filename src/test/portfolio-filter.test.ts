import { describe, expect, it } from "vitest";
import { filterPortfolio, PORTFOLIO } from "@/components/gallery/portfolio-content";
describe("approved demo gallery categories", () => {
  it("keeps all 153 photographs", () => { expect(filterPortfolio("Everything")).toHaveLength(153); });
  it.each([["Weddings", 71], ["Cultural celebrations", 7], ["Design & details", 61], ["Corporate", 14]])("keeps the demo's %s grouping", (category, count) => {
    const photos = filterPortfolio(String(category)); expect(photos).toHaveLength(Number(count)); expect(photos.every(p => p.category === category)).toBe(true);
  });
  it("each photograph belongs to exactly one category", () => { expect(new Set(PORTFOLIO.map(p => p.src)).size).toBe(153); });
});
