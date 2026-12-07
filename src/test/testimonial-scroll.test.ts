import { describe, expect, it } from "vitest";
import { testimonialOffset, testimonialTravel } from "@/components/home/testimonial-scroll";

describe("Scroll-driven testimonials", () => {
  it("moves right to left by the distance scrolled inside the section", () => {
    expect(testimonialOffset(1250, 1000, 800)).toBe(250);
    expect(testimonialOffset(900, 1000, 800)).toBe(0);
  });

  it("stops at the last card so further scrolling continues down the page", () => {
    const travel = testimonialTravel(1328, 416);
    expect(travel).toBe(912);
    expect(testimonialOffset(2200, 1000, travel)).toBe(912);
    expect(testimonialTravel(416, 416)).toBe(0);
  });
});
