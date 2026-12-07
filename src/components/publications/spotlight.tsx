import { Placeholder } from "@/components/home/placeholder";
import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { PHOTOS, SPOTLIGHT } from "./content";
export function Spotlight() {
  return <section data-testid="pub-s4" className="pub-spotlight relative z-10 bg-sand"><div className="container-bl editorial-split"><div data-reveal><p className="eyebrow">Cover feature</p><h2 className="type-h2 mt-5">Paola &amp; Jeff Teague</h2><p className="type-body mt-7">{SPOTLIGHT} <a className="underline decoration-gold underline-offset-4" href="https://www.bluellama.events/post/style-me-pretty-cover-feature">Style Me Pretty Cover Feature</a></p><a className="btn btn-outline mt-8" href={LIVE_BOOKING_URL}>Book a Consultation</a></div><Placeholder photo={PHOTOS[5]} label="Teague bridal portrait" ratio="3 / 4" className="pub-spotlight-photo" /></div></section>;
}