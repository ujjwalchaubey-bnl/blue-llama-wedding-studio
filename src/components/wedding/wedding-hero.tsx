import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { INTRO } from "./content";

/**
 * Emily Dumont services hero: small label and a wide caps headline; below, a ruled text column
 * (paragraph + black button, the rule ending at the button) beside a large portrait with a
 * small photo set against its top-right corner. The portrait zooms 100% → 106% once over 12s.
 */
export function WeddingHero() {
  return (
    <section aria-labelledby="wp-title" className="overflow-hidden bg-ivory pb-[72px] pt-32 md:pt-36">
      <div className="container-bl">
        <p data-reveal className="eyebrow text-ink">
          Welcome to Blue Llama Events
        </p>
        <h1 id="wp-title" data-reveal style={delay(120)} className="type-h1 mt-6 max-w-[900px] font-light uppercase xl:text-[64px] xl:leading-[68px]">
          Wedding Planning &amp; Coordination Services
        </h1>

        <div className="mt-12 grid gap-14 lg:mt-10 lg:grid-cols-[minmax(0,1fr)_340px] lg:gap-16 lg:pr-[132px] xl:grid-cols-[minmax(0,1fr)_360px]">
          <div className="lg:self-start lg:border-l lg:border-ink lg:pt-12 lg:pl-10 xl:ml-14 xl:pl-16">
            <p data-reveal style={delay(240)} className="type-body max-w-[510px]">
              {INTRO.opening}
            </p>
            <div data-reveal style={delay(360)} className="mt-12">
              <a href={PATHS.bookOnline} className="btn btn-primary">
                Schedule a Consultation
              </a>
            </div>
          </div>

          <div className="relative">
            <div className="overflow-hidden">
              <Placeholder
                label="Wedding hero — couple portrait — 5:6"
                photo={PHOTOS.specialPortrait}
                ratio="5 / 6"
                position="50% 22%"
                reveal={false}
                eager
                imgClassName="wp-hero-zoom"
              />
            </div>
            {/* Inset: set against the portrait's top-right corner, rising beside the headline; no loose frame */}
            <div className="relative mt-6 w-[62%] sm:w-[44%] lg:absolute lg:bottom-[calc(100%-44px)] lg:left-[calc(100%-34px)] lg:mt-0 lg:w-[190px]">
              <Placeholder
                label="Wedding hero — tablescape detail — 3:4"
                photo={PHOTOS.lakesideTables}
                ratio="3 / 4"
                position="38% 50%"
                delay={240}
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
