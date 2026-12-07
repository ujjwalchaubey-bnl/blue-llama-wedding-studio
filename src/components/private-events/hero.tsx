import { Placeholder } from "@/components/home/placeholder";
import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { EYEBROW, PHOTOS } from "./content";
export function PrivateEventsHero() {
  return <section data-testid="private-s1" className="private-hero bg-ivory"><Placeholder photo={PHOTOS[4]} label="Banquet hall" eager reveal={false} className="private-hero-main new-photo-load" /><div className="private-hero-copy"><p className="eyebrow text-gold">{EYEBROW}</p><h1 className="type-h1 mt-6">Corporate Events &amp; <span className="italic">Private Parties</span></h1><a href={LIVE_BOOKING_URL} className="btn btn-primary mt-8">Book Now</a><Placeholder photo={PHOTOS[3]} label="Champagne tray" ratio="3 / 2" className="private-hero-small" /></div></section>;
}