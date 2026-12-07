import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { INTRO } from "./content";

/**
 * Aubrey & Brandon About hero: one full-width landscape photo with no text on it; below, a tall
 * photo on the left that rises across the landscape's bottom edge, and on the right a small label,
 * the statement headline (second line italic) and a calm paragraph. No button.
 */
export function CorporateHero() {
  return (
    <section aria-labelledby="cs-title" className="bg-ivory pb-[72px] pt-[68px] lg:pb-10 lg:pt-24">
      <Placeholder
        label="Corporate hero — conference audience — full width"
        photo={PHOTOS.corporateAudience}
        position="50% 36%"
        eager
        className="h-[220px] w-full sm:h-[300px] lg:h-[300px]"
      />
      <div className="container-bl">
        <div className="mx-auto grid max-w-[1040px] gap-10 lg:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] lg:gap-20">
          <div className="relative z-10 -mt-12 w-[58%] max-w-[400px] lg:-mt-24 lg:w-auto">
            <Placeholder
              label="Corporate hero — the team meeting clients — 5:6"
              photo={PHOTOS.stepConsultation}
              ratio="5 / 6"
              position="42% 50%"
              delay={120}
            />
          </div>
          <div className="lg:pt-14">
            <p data-reveal className="eyebrow text-ink">
              Corporate &amp; Social Events
            </p>
            <h1
              id="cs-title"
              data-reveal
              style={delay(120)}
              className="type-h1 mt-6 font-light xl:text-[60px] xl:leading-[64px]"
            >
              Corporate &amp; Social <span className="em-blue block">Event Planning</span>
            </h1>
            <p data-reveal style={delay(240)} className="type-body mt-7 max-w-[540px]">
              {INTRO}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
