import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { COORDINATION } from "./content";

/**
 * Aubrey & Brandon videography block: one tall photo left; on the right a small spaced label, a
 * serif heading, copy, the list in two columns, and an underlined text link. The photo is as tall
 * as the text and starts 64px above the section, crossing the bottom edge of Full Planning.
 */
export function Coordination() {
  return (
    <section aria-labelledby="wp-coordination" className="relative z-10 bg-paper pb-[72px] lg:pb-24">
      <div className="container-bl">
        <div className="mx-auto grid max-w-[1120px] gap-10 lg:grid-cols-[minmax(0,42fr)_minmax(0,58fr)] lg:gap-20">
          <div className="relative -mt-10 w-[78%] lg:mt-0 lg:w-auto">
            <Placeholder
              label="Coordination — calm wedding-day photo — tall"
              photo={PHOTOS.weddingCoordination}
              position="50% 40%"
              className="aspect-[3/4] lg:absolute lg:inset-x-0 lg:-top-16 lg:bottom-0 lg:aspect-auto"
            />
          </div>
          <div className="lg:pt-24">
            <p data-reveal className="eyebrow text-ink">
              For Couples Who Planned It Themselves
            </p>
            <h2
              id="wp-coordination"
              data-reveal
              style={delay(120)}
              className="mt-5 font-display text-[40px] leading-[44px] md:text-[52px] md:leading-[56px]"
            >
              Wedding Coordination
            </h2>
            <p data-reveal style={delay(240)} className="type-body mt-6 max-w-[560px]">
              {COORDINATION.text}
            </p>
            <ul
              data-reveal
              style={delay(360)}
              className="mt-7 gap-x-8 sm:columns-2 font-sans text-[15px] leading-[1.4] md:text-[16px]"
              data-testid="coordination-list"
            >
              {COORDINATION.items.map((item) => (
                <li key={item} className="break-inside-avoid pb-2">
                  {item}
                </li>
              ))}
            </ul>
            <a href={PATHS.gallery} data-reveal style={delay(480)} className="link-rule-gold mt-7 text-ink">
              See Coordination in Action →
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
