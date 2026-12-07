import logoDark from "@/assets/brand/blue-llama-logo-dark.png.asset.json";
import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

// The three words Jean uses for the name, from her own quote.
const WORDS = ["Whimsical.", "Unique.", "Personal."];

/**
 * Emily Dumont "Hi, I'm Emily" about block: editorial text column on the left; on the right a
 * tall colour portrait at the far edge, a black-and-white photo in a thin-ruled frame set lower
 * and to its left, the monogram sitting on that frame's top edge, and one underlined text link
 * under the tall photo.
 */
export function NameStory() {
  return (
    <section aria-labelledby="name-title" className="section-pad bg-ivory">
      <div className="container-bl grid gap-16 lg:grid-cols-[minmax(0,46fr)_minmax(0,54fr)] lg:items-center lg:gap-16 xl:gap-24">
        <div>
          <p data-reveal className="eyebrow text-ink">
            About Us — The Name
          </p>
          <h2 id="name-title" data-reveal style={delay(120)} className="type-h2 mt-6 max-w-[520px]">
            A name that reflects our personality and <span className="em-blue">style</span>
          </h2>
          <p data-reveal style={delay(240)} className="type-body mt-8 max-w-[520px]">
            &ldquo;We wanted a name that reflected our personality and style: whimsical, unique and
            personal. We don&rsquo;t own any llamas, but we sure know some people who do.&rdquo;
          </p>
          <ul data-reveal style={delay(360)} className="mt-12 space-y-3 xl:mt-14">
            {WORDS.map((w) => (
              <li key={w} className="font-display text-[24px] italic leading-[32px] text-ink md:text-[26px] md:leading-[34px]">
                {w}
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
          <div className="absolute bottom-0 left-0 w-[53%] border border-ink bg-ivory p-3 md:p-4">
            <Placeholder
              label="About — the team with clients, black and white — 4:5"
              photo={PHOTOS.stepConsultation}
              bw
              ratio="4 / 5"
              delay={200}
            />
          </div>
          {/* Jean's monogram, resting on the framed photo's top edge */}
          <div className="absolute left-[20%] top-[24%] z-10 aspect-[900/372] w-[40%] overflow-hidden" aria-hidden="true">
            <img src={logoDark.url} alt="" width={900} height={449} loading="lazy" className="w-full" />
          </div>
          <a
            href={PATHS.team}
            data-reveal
            style={delay(360)}
            className="link-rule absolute bottom-[9%] right-0 w-[42%] text-ink"
          >
            Meet Our Team
          </a>
        </div>
      </div>
    </section>
  );
}
