import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { DRAFT_SUBLINE } from "./content";

export function IndianapolisHero() {
  return (
    <section data-testid="indy-s1" className="indy-hero bg-ivory">
      <div className="container-bl">
        <div className="indy-hero-copy text-center">
          <h1 className="indy-title font-display">
            Wedding Planners
            <br />
            Indianapolis &amp; Chicago
          </h1>
          <h2 className="indy-subtitle mx-auto mt-4 font-display">
            Complete Wedding Planning In Indianapolis, Surrounding Areas And Chicago.
          </h2>
          <p className="indy-intro type-body mt-3 italic">{DRAFT_SUBLINE}</p>
        </div>
        <div className="indy-pair mt-8 grid">
          <Placeholder
            photo={PHOTOS.galleryReception}
            label="Wedding reception"
            eager
            reveal={false}
            className="new-photo-load"
          />
          <Placeholder
            photo={PHOTOS.doorWedding}
            label="Wedding couple"
            reveal={false}
            className="new-photo-load"
          />
        </div>
      </div>
    </section>
  );
}
