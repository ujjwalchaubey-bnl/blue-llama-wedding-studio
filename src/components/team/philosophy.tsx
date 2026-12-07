import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PHILOSOPHY, STATEMENT } from "./content";
import { Runs } from "./runs";

/**
 * Alison Mae About opening: left, a large serif statement, a small label over a hairline and
 * calm paragraphs; right, one tall portrait photo the full height of the text column.
 */
export function Philosophy() {
  return (
    <section aria-labelledby="team-philosophy" className="bg-ivory py-[72px] lg:py-14">
      <div className="container-bl grid gap-12 lg:grid-cols-[minmax(0,57fr)_minmax(0,43fr)] lg:gap-20">
        <div>
          <h2
            id="team-philosophy"
            data-reveal
            className="max-w-[520px] font-display text-[34px] font-light leading-[40px] text-ink md:text-[46px] md:leading-[52px]"
          >
            {STATEMENT}
          </h2>
          <p data-reveal style={delay(120)} className="eyebrow mt-8 text-ink">
            Our Philosophy
          </p>
          <span data-reveal style={delay(120)} className="mt-3 block h-px bg-ink/25" aria-hidden="true" />
          <div className="mt-6 max-w-[600px] space-y-[18px] font-sans text-[16px] leading-[26px] text-ink md:text-[17px] md:leading-[27px]">
            {PHILOSOPHY.map((runs, i) => (
              <p key={i} data-reveal style={delay(240 + i * 120)}>
                <Runs runs={runs} />
              </p>
            ))}
          </div>
        </div>
        <Placeholder
          label="Philosophy — reception table with gold candelabra — tall portrait"
          photo={PHOTOS.specialTables}
          className="aspect-[4/5] w-full sm:mx-auto sm:max-w-[440px] lg:mx-0 lg:aspect-auto lg:justify-self-end"
        />
      </div>
    </section>
  );
}
