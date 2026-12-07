import logoDark from "@/assets/brand/blue-llama-logo-dark.png.asset.json";
import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

const CULTURES = ["\n", "\n", "\n", "\n", "\n", "\n"];

/**
 * Emily Dumont's "Hi, I'm Emily" about block, using Jean's existing words: editorial text on
 * the left; a tall planner portrait, framed team photo and the real monogram on the right.
 * This is the page's single About section; the separate name-story section was removed.
 */
export function WhatMakesUsSpecial() {
  return (
    <section aria-labelledby="special-title" className="section-pad bg-paper">
      <div className="container-bl grid gap-16 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:items-center lg:gap-16 xl:gap-24">
        <div>
          <h2 id="special-title" data-reveal className="type-h2 max-w-[560px]">
            <span className="block italic">Meet Blue Llama Events.</span>
            <span className="mt-2 block">
              We love to bring families together to celebrate <span className="em-blue">each other.</span>
            </span>
          </h2>

          <div className="type-body mt-10 max-w-[540px] space-y-6">
            <p data-reveal style={delay(120)}>
              Blue Llama is recognized as a top luxury{" "}
              <a href={PATHS.weddingPlanning} className="link-inline">
                wedding planner
              </a>{" "}
              in the Midwest. We specialize in cultural events, both weddings and{" "}
              <a href={PATHS.corporateSocial} className="link-inline">
                corporate events
              </a>{" "}
              fusing multiple cultures and traditions.
            </p>
            <p data-reveal style={delay(240)}>
              Whether you are traditional or want a modernized wedding we work with you on all the
              details to make sure your event is everything you envision it. Find out why our clients
              and vendor partners consistently rate us as the best Indianapolis{" "}
              <a
                href="https://www.theknot.com/content/what-do-wedding-planners-do"
                target="_blank"
                rel="noopener noreferrer"
                className="link-inline"
              >
                wedding planners
              </a>
              .
            </p>
          </div>

          <a
            href={PATHS.team}
            data-reveal
            style={delay(360)}
            className="link-rule mt-10 inline-flex text-ink"
          >
            Meet Our Team
          </a>

          <p data-reveal style={delay(360)} className="mt-10 max-w-[420px] font-display text-[24px] italic leading-[32px] text-ink md:text-[26px] md:leading-[34px]">
            Every tradition has its own rhythm. We learn yours.
          </p>
          <ul data-reveal style={delay(480)} className="mt-6 space-y-3" aria-label="Cultures we have planned for">
            {CULTURES.map((culture) => (
              <li key={culture} className="font-display text-[24px] italic leading-[32px] text-ink md:text-[26px] md:leading-[34px]">
                {culture}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative mx-auto aspect-[100/106] w-full max-w-[640px] lg:mx-0 lg:justify-self-end">
          <Placeholder
            label="About — planner at work, colour — 2:3"
            photo={PHOTOS.specialPlanner}
            ratio="2 / 3"
            className="absolute right-0 top-0 w-[46%]"
          />
          <div className="absolute bottom-0 left-0 w-[53%] border border-ink bg-paper p-3 md:p-4">
            <Placeholder
              label="About — the team with clients, black and white — 4:5"
              photo={PHOTOS.stepConsultation}
              bw
              ratio="4 / 5"
              delay={200}
            />
          </div>
          <div className="absolute left-[20%] top-[24%] z-10 aspect-[900/372] w-[40%] overflow-hidden" aria-hidden="true">
            <img src={logoDark.url} alt="" width={900} height={449} loading="lazy" className="w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
