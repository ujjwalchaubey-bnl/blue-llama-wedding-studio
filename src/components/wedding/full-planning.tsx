import { delay } from "@/components/home/motion";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { FULL_PLANNING } from "./content";

const COLUMNS = [0, 1, 2].map((c) => FULL_PLANNING.items.slice(c * 5, c * 5 + 5));

/**
 * Emily Dumont package block: two small photos tucked into the top corners of the container, a
 * centred italic package name and paragraph, a "What's included" label, then the list in three
 * columns with thin vertical rules. Sized so the whole block reads in one screen.
 * The top-right photo is the image pair's smaller photo continuing across the seam.
 */
export function FullPlanning() {
  return (
    <section aria-labelledby="wp-full" className="relative z-10 bg-ivory pb-[72px] lg:pb-[120px]">
      <div className="container-bl relative">
        <div className="flex items-start justify-between lg:block">
          <Placeholder
            label="Full planning — tablescape, top-left corner — 4:5"
            photo={PHOTOS.galleryReception}
            bw
            ratio="4 / 5"
            className="w-[40%] max-w-[280px] lg:absolute lg:left-8 lg:top-0 lg:w-[180px] xl:w-[220px]"
          />
          <Placeholder
            label="Full planning — table detail continuing from the image pair, top-right corner — 3:4"
            photo={PHOTOS.specialTables}
            ratio="3 / 4"
            position="50% 88%"
            delay={120}
            className="-mt-10 w-[30%] max-w-[280px] lg:absolute lg:-top-10 lg:right-8 lg:mt-0 lg:w-[160px] xl:w-[200px]"
          />
        </div>

        <div className="mx-auto max-w-[600px] pt-12 text-center lg:max-w-[500px] lg:pt-[72px] xl:max-w-[680px]">
          <h2
            id="wp-full"
            data-reveal
            className="mx-auto max-w-[620px] font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px] xl:text-[48px] xl:leading-[54px]"
          >
            <span className="block italic">The Full Planning Experience</span>
            <span className="block">Full Wedding Planning &amp; Coordination Services</span>
          </h2>
          <p data-reveal style={delay(120)} className="type-body mt-7">
            {FULL_PLANNING.text}
          </p>
          <p data-reveal style={delay(240)} className="eyebrow mt-8 text-ink">
            What&rsquo;s Included:
          </p>
        </div>

        <div data-reveal style={delay(360)} className="mt-8 grid md:grid-cols-3" data-testid="full-planning-list">
          {COLUMNS.map((items, c) => (
            <ul
              key={items[0]}
              className={`space-y-[10px] px-6 text-center ${c > 0 ? "pt-[10px] md:border-l md:border-ink md:pt-0" : ""}`}
            >
              {items.map((item) => (
                <li key={item} className="font-sans text-[15px] leading-[1.35] md:text-[16px]">
                  {item}
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
