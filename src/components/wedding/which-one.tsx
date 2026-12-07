import type { CSSProperties } from "react";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { CHOICES } from "./content";

/**
 * Alison Mae core-values block on Warm Sand: a narrow left column with a large serif title and a
 * framed black-and-white photo; a wider right column of numbered rows on hairline rules.
 */
export function WhichOne() {
  return (
    <section aria-labelledby="wp-which" className="bg-sand py-[72px] md:py-24">
      <div className="container-bl">
        <div className="mx-auto grid max-w-[1040px] gap-14 lg:grid-cols-[minmax(0,40fr)_minmax(0,60fr)] lg:gap-24">
          <div>
            <h2
              id="wp-which"
              data-reveal
              className="font-display text-[42px] font-light uppercase leading-[46px] md:text-[56px] md:leading-[60px]"
            >
              Which one is right for you?
            </h2>
            <div className="mt-10 w-[70%] max-w-[300px] border-[6px] border-ink lg:w-[84%]">
              <Placeholder
                label="Which one — planner with the bride, black and white — 4:5"
                photo={PHOTOS.stepDress}
                bw
                ratio="4 / 5"
              />
            </div>
          </div>

          <ol>
            {CHOICES.map((c, i) => (
              <li
                key={c.title}
                data-reveal
                style={{ "--reveal-delay": `${i * 120}ms` } as CSSProperties}
                className={`grid grid-cols-[44px_minmax(0,1fr)] gap-x-4 pb-10 md:grid-cols-[60px_minmax(0,1fr)] ${i > 0 ? "border-t border-ink/30 pt-10" : "lg:pt-2"}`}
              >
                <span className="eyebrow pt-3 text-ink md:pt-4" aria-hidden="true">
                  0{i + 1}
                </span>
                <div>
                  <h3 className="font-display text-[32px] leading-[38px] md:text-[40px] md:leading-[46px]">{c.title}</h3>
                  <p className="type-body mt-6 max-w-[440px]">{c.text}</p>
                  <a href={PATHS.bookOnline} className="btn btn-primary mt-8 px-6 py-3.5">
                    Schedule a Consultation
                  </a>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
