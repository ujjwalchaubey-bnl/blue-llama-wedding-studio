import { describe, expect, it } from "vitest";
import { ALL_PHOTOS, FEATURED, MOSAIC, MOSAIC_FIRST, MOSAIC_SECOND, RIBBON } from "@/components/gallery/content";

describe("Gallery page content", () => {
  it("shows three featured cards with a title each, never an empty placeholder box", () => {
    expect(FEATURED).toHaveLength(3);
    for (const card of FEATURED) {
      expect(card.caption.trim().length).toBeGreaterThan(0);
      expect(card.caption).not.toMatch(/[\[\]]/);
    }
  });

  it("closes on six ribbon photos and fills the mosaic with at least 18 photos in two blocks", () => {
    expect(RIBBON).toHaveLength(6);
    expect(MOSAIC.length).toBeGreaterThanOrEqual(18);
    expect(MOSAIC_FIRST.rows.flat().length + MOSAIC_FIRST.side.length + MOSAIC_SECOND.flat().length).toBe(MOSAIC.length);
  });

  it("puts every photo in the lightbox exactly once, all from Jean's gallery", () => {
    expect(new Set(ALL_PHOTOS.map((p) => p.src)).size).toBe(ALL_PHOTOS.length);
    for (const photo of ALL_PHOTOS) expect(photo.source).toBe("/ourgallery");
  });
});
