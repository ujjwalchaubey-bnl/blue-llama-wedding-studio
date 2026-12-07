import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { CONCIERGE } from "./content";

/**
 * Alison Mae "The DETAILS" block: a serif section heading (first word italic), a hairline, then a
 * text column beside one tall black-and-white portrait. The eleven details are set as two quiet
 * serif columns, each opened by a short gold dash — no rules, no rows. The portrait is as tall as
 * the text and runs 48px past the section into the next one.
 */
export function Concierge() {
  return (
    <section aria-labelledby="wp-concierge" className="relative z-10 bg-ivory pb-[72px] pt-14 lg:pb-8">
      <div className="container-bl">
        <h2
          id="wp-concierge"
          data-reveal
          className="text-center font-display text-[40px] font-light leading-[44px] md:text-[56px] md:leading-[60px]"
        >
          <span className="italic">The</span> <span className="uppercase">Concierge</span>
        </h2>
        <div className="mt-6 h-px w-full bg-ink/25" aria-hidden="true" />

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,68fr)_minmax(0,32fr)] lg:gap-16">
          <div>
            <p data-reveal className="eyebrow text-ink">
              Bridal Concierge Services
            </p>
            <h3
              data-reveal
              style={delay(120)}
              className="mt-5 font-display text-[30px] leading-[36px] md:text-[36px] md:leading-[42px]"
            >
              The details you&rsquo;d rather not think about <span className="em-blue">on your wedding day.</span>
            </h3>
            <div data-reveal style={delay(240)} className="type-body mt-5 space-y-3">
              {CONCIERGE.text.map((t) => (
                <p key={t}>{t}</p>
              ))}
            </div>
            <ul data-reveal style={delay(360)} className="mt-6 gap-x-12 sm:columns-2" data-testid="concierge-list">
              {CONCIERGE.items.map((item) => (
                <li
                  key={item}
                  className="relative break-inside-avoid pb-2 pl-8 font-display text-[18px] leading-[24px] text-ink before:absolute before:left-0 before:top-[12px] before:h-px before:w-4 before:bg-gold"
                >
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="relative max-lg:order-first">
            <Placeholder
              label="Concierge — gown / bride preparation, black and white — tall"
              photo={PHOTOS.weddingGown}
              bw
              position="50% 40%"
              className="aspect-[4/5] w-[78%] lg:absolute lg:inset-x-0 lg:-bottom-20 lg:top-0 lg:aspect-auto lg:w-auto"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
