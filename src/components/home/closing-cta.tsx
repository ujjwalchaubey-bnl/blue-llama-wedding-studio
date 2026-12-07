import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

/**
 * Alison Mae closing block: one full-bleed black-and-white photo under an even dark veil, with a
 * centred stack — small italic line, oversized caps headline (italic second part), one short
 * line and the booking button.
 */
export function ClosingCta({ bookingHref = PATHS.bookOnline }: { bookingHref?: string }) {
  return (
    <section
      aria-labelledby="closing-title"
      className="relative isolate flex min-h-[620px] items-center overflow-hidden bg-llama text-ivory md:min-h-[760px]"
    >
      <Placeholder
        label="Closing — guests celebrating, black and white — full width"
        photo={PHOTOS.galleryCelebration}
        bw
        reveal={false}
        className="absolute inset-0 -z-20"
      />
      <div className="absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--llama)_52%,transparent)]" aria-hidden="true" />

      <div className="container-bl section-pad text-center">
        <h2 id="closing-title" data-reveal className="text-on-film text-ivory">
          <span className="block font-display text-[30px] italic leading-[36px] md:text-[44px] md:leading-[50px]">
            Ready to see
          </span>
          <span className="type-display mt-2 block uppercase">
            your day <span className="italic">come to life?</span>
          </span>
        </h2>
        <p data-reveal style={delay(120)} className="text-on-film type-body mx-auto mt-8 max-w-[46ch] text-ivory">
          Free consultation, at our office or by phone. One event per day.
        </p>
        <div data-reveal style={delay(240)} className="mt-10">
          <a href={bookingHref} className="btn btn-light">
            Book a Consultation
          </a>
        </div>
      </div>
    </section>
  );
}
