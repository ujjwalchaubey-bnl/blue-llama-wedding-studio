import { delay } from "@/components/home/motion";
import { PATHS } from "@/components/home/site-links";
import { BOOK_LABEL, HIGHLIGHTS_LABEL, MOMENT, MOMENT_SMALL, STATEMENT } from "./content";
import { PhotoButton } from "./photo-button";

/**
 * Alison Mae "Portfolio Highlights" intro: left, a small caps label, one large serif statement
 * and an outlined button, then a smaller photo that carries the column down to the section's
 * bottom edge; right, one tall portrait the height of the column. No paragraph (none exists).
 * The portrait runs 56px over the photo ribbon below.
 */
export function Moment() {
  return (
    <section aria-labelledby="gallery-moment" className="relative z-10 bg-sand pt-[72px] lg:pt-14">
      <div className="container-bl grid gap-10 lg:grid-cols-[minmax(0,1fr)_516px] lg:gap-20">
        <div data-testid="moment-left" className="flex flex-col justify-between gap-8 lg:pb-8">
          <div>
            <p data-reveal className="eyebrow text-ink">
              {HIGHLIGHTS_LABEL}
            </p>
            <h2 id="gallery-moment" data-reveal style={delay(120)} className="type-display mt-5 font-light text-ink">
              {STATEMENT}
            </h2>
            <div data-reveal style={delay(240)} className="mt-9">
              <a href={PATHS.bookOnline} className="btn btn-outline">
                {BOOK_LABEL}
              </a>
            </div>
          </div>
          <PhotoButton photo={MOMENT_SMALL} label="Moment break — smaller photo under the button" className="w-full" frameClassName="aspect-[2/1] lg:aspect-auto lg:h-[240px]" />
        </div>
        <PhotoButton
          photo={MOMENT}
          label="Moment break — tall portrait"
          className="-mb-14 mx-auto w-[78%] max-w-[516px] lg:mx-0 lg:w-full"
          frameClassName="aspect-[3/4]"
        />
      </div>
    </section>
  );
}
