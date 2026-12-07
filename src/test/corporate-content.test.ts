import { describe, expect, it } from "vitest";
import { CHIPS, CONFERENCES, PARTIES } from "@/components/corporate/content";

describe("Corporate & Social page content", () => {
  it("shows the seven chips from the brief, in order", () => {
    expect([...CHIPS]).toEqual([
      "Conferences",
      "Product launches",
      "Fashion shows",
      "Book launches",
      "Celebratory parties",
      "Employee fun days",
      "Virtual events",
    ]);
  });
  it("keeps Jean's block headings", () => {
    expect(CONFERENCES.heading).toBe("Corporate Conferences & Product Promotions");
    expect(PARTIES.heading).toBe("Corporate Parties & Employee Fun Days");
  });
});
