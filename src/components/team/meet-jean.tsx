import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { SPECIAL } from "./content";
import { Runs } from "./runs";

/**
 * Emily Dumont "Hi, I'm Emily" teaser: left, an italic lead-in, a serif headline, two short
 * paragraphs and a small label over short italic lines; right, a tall portrait with an offset
 * outline and one smaller photo beside it. The words are Jean's own from her live homepage and
 * the photos show her planners at work. The arch rises 56px above this section into the proof strip.
 */
export function MeetJean() {
  return (
    <section aria-labelledby="team-jean" className="relative z-10 bg-ivory pb-[72px] pt-[72px] lg:pb-16 lg:pt-[72px]">
      <div className="container-bl grid gap-14 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:items-start lg:gap-20">
        <div>
          <h2 id="team-jean" data-reveal>
            <span className="block font-display text-[34px] italic leading-[40px] text-ink md:text-[40px] md:leading-[46px]">
              {SPECIAL.leadIn}
            </span>
            <span className="mt-2 block font-display text-[26px] leading-[34px] text-ink md:text-[32px] md:leading-[40px]">
              {SPECIAL.headline}
            </span>
          </h2>
          <div className="mt-6 space-y-4">
            {SPECIAL.paragraphs.map((runs, i) => (
              <p key={i} data-reveal style={delay(120 + i * 120)} className="type-body">
                <Runs runs={runs} />
              </p>
            ))}
          </div>
          <p data-reveal style={delay(360)} className="type-body mt-8">
            {SPECIAL.culturesLabel}
          </p>
          <ul className="mt-4 flex flex-wrap gap-x-8 gap-y-2">
            {SPECIAL.cultures.map((text, i) => (
              <li key={text} data-reveal style={delay(480 + i * 80)} className="font-display text-[21px] italic leading-[28px] text-ink md:text-[24px] md:leading-[32px]">
                {text}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[100/112] w-full max-w-[560px] lg:mx-0 lg:-mt-[128px] lg:justify-self-end">
          <Placeholder
            label="Planner guiding the bride on the wedding day — arch portrait"
            photo={PHOTOS.stepDay}
            position="74% 50%"
            shape="arch"
            revealKind="arch"
            className="arch-outline absolute right-3 top-3 w-[58%] lg:top-0"
            ratio="5 / 8"
          />
          <Placeholder
            label="The team planning around a table — smaller photo"
            photo={PHOTOS.stepConsultation}
            ratio="4 / 5"
            delay={200}
            className="absolute bottom-0 left-0 z-10 w-[46%]"
          />
        </div>
      </div>
    </section>
  );
}
