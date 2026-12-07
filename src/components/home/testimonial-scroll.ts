/** A finite horizontal journey: the final card is fully visible before the page continues. */
export function testimonialTravel(contentWidth: number, cardWidth: number) {
  return Math.max(0, contentWidth - cardWidth);
}

export function testimonialOffset(scrollY: number, start: number, travel: number) {
  return Math.min(Math.max(scrollY - start, 0), travel);
}
