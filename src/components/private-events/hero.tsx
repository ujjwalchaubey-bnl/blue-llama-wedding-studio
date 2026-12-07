import { Placeholder } from "@/components/home/placeholder";
import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { EYEBROW, PHOTOS } from "./content";

export function PrivateEventsHero() {
  return (
    <section data-testid="private-s1" className="private-hero bg-ivory">
      <div className="container-bl private-hero-layout">
        <div className="private-hero-copy">
          <p className="eyebrow text-ink/60">{EYEBROW}</p>
          <h1 className="type-h1 mt-5">
            Corporate Events &amp; <span className="italic">Private Parties</span>
          </h1>
          <span className="private-hero-rule" aria-hidden="true" />
          <a href={LIVE_BOOKING_URL} className="btn btn-primary mt-8">
            Book Now
          </a>
        </div>
        <Placeholder
          photo={PHOTOS[4]}
          label="Banquet hall"
          eager
          reveal={false}
          className="private-hero-main new-photo-load"
        />
      </div>
    </section>
  );
}
