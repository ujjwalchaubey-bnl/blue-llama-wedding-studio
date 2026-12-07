import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { INTRO, LABEL, WELCOME } from "./content";

/**
 * Aubrey & Brandon About hero: one full-width landscape photo with no text on it, and a light
 * card that crosses the photo's bottom edge carrying the label, the headline and a calm
 * paragraph. Ours is text-only and centred (there is no team photo yet). No button.
 */
export function TeamHero() {
  return (
    <section aria-labelledby="team-title" className="bg-ivory pb-8 pt-[68px] lg:pb-6 lg:pt-24">
      <Placeholder
        label="Our Team hero — reception under chandeliers — full width"
        photo={PHOTOS.galleryReception}
        position="50% 24%"
        eager
        reveal={false}
        className="team-hero-photo h-[240px] w-full sm:h-[320px] lg:h-[400px]"
      />
      <div className="container-bl">
        <div className="team-card-rise relative z-10 mx-auto -mt-8 max-w-[760px] bg-ivory px-6 py-10 text-center sm:px-12 lg:-mt-16 lg:px-20 lg:py-14">
          <p className="eyebrow text-ink">{LABEL}</p>
          <h1 id="team-title" className="type-h1 mt-5 font-light">
            {WELCOME}
          </h1>
          <p className="type-body mx-auto mt-6 max-w-[540px]">{INTRO}</p>
        </div>
      </div>
    </section>
  );
}
