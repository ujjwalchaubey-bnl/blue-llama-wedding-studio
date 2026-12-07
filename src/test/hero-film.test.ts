import { expect, it } from "vitest";
import { HERO_FILM } from "@/components/home/photos";
import uploadedFilm from "@/assets/video/homepage_event_film.mp4.asset.json";

it("uses the client’s uploaded film starting at 4 seconds (00:04)", () => {
  expect(HERO_FILM.src).toBe(uploadedFilm.url);
  expect(HERO_FILM.startTime).toBe(4);
});