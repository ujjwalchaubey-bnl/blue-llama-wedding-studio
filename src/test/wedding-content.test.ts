import { describe, expect, it } from "vitest";
import {
  CONCIERGE,
  COORDINATION,
  FAQS,
  FULL_PLANNING,
  ROTATING_LINES,
  ROTATING_LINES_INTERVAL_MS,
} from "@/components/wedding/content";

describe("Wedding planning page content", () => {
  it("lists 15 Full Planning items", () => {
    expect(FULL_PLANNING.items).toHaveLength(15);
  });
  it("lists 11 Coordination items", () => {
    expect(COORDINATION.items).toHaveLength(11);
  });
  it("lists 11 Concierge items", () => {
    expect(CONCIERGE.items).toHaveLength(11);
  });
  it("spells Management correctly and shows three FAQs", () => {
    expect([...FULL_PLANNING.items, ...COORDINATION.items].join(" ")).not.toContain("Managment");
    expect(FAQS).toHaveLength(3);
  });
  it("ends the third FAQ question with a question mark", () => {
    expect(FAQS[2].q).toBe("Is a wedding coordinator or planner needed if the venue offers a Venue Coordinator?");
  });
  it("rotates Jean's three own lines every 3 seconds, with no client quotes", () => {
    expect(ROTATING_LINES_INTERVAL_MS).toBe(3000);
    expect(ROTATING_LINES.map((l) => l.text)).toEqual([
      "Thoughtfully planned, beautifully executed, and completely stress-free.",
      "We manage the details so you can enjoy the experience.",
      "Whimsical by name, meticulous by nature.",
    ]);
    expect(ROTATING_LINES.every((l) => l.by === undefined)).toBe(true);
  });
});
