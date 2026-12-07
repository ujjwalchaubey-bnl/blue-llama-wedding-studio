import type { ReactNode } from "react";
import { delay } from "@/components/home/motion";
import type { Photo } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";

type ServiceBlockProps = {
  id: string;
  /** Small label above the heading, only where the service's name is not the heading itself. */
  label?: string;
  heading: string;
  text: ReactNode;
  photo: Photo;
  photoLabel: string;
  position?: string;
  /** One text link under the button. */
  after?: ReactNode;
  first?: boolean;
  last?: boolean;
  compact?: boolean;
  showBooking?: boolean;
  headingClassName?: string;
};

/**
 * The one unit every service in the family uses (Aubrey & Brandon "The Experience" row): hairline
 * above, square photo on the left, letter-spaced caps heading with its paragraph on the right, and
 * the outlined "Plan Your Event →" button. Only photo, heading and paragraph differ per block.
 */
export function ServiceBlock({ id, label, heading, text, photo, photoLabel, position, after, first, last, compact = false, showBooking = true, headingClassName }: ServiceBlockProps) {
  return (
    <section
      aria-labelledby={id}
      data-testid="service-block"
      className={`bg-ivory ${first ? "pt-[72px] lg:pt-24" : ""} ${last ? "pb-[72px] lg:pb-24" : ""}`}
    >
      <div className="container-bl">
        <div
          className={`mx-auto grid max-w-[900px] items-center gap-8 border-t border-ink/25 ${compact ? "py-3 sm:grid-cols-[200px_minmax(0,1fr)] sm:gap-10" : "py-12 sm:grid-cols-[244px_minmax(0,1fr)] sm:gap-12 lg:py-14"} ${last ? "border-b" : ""}`}
        >
          <Placeholder label={photoLabel} photo={photo} ratio="1 / 1" {...(position ? { position } : {})} className="w-[72%] sm:w-auto" />
          <div>
            {label ? (
              <p data-reveal className="eyebrow mb-4 text-ink">
                {label}
              </p>
            ) : null}
            <h2
              id={id}
              data-reveal
              className={headingClassName ?? "font-display text-[16px] font-medium uppercase leading-[26px] tracking-[0.22em] text-ink"}
            >
              {heading}
            </h2>
            <p data-reveal style={delay(120)} className="type-body mt-4 max-w-[520px]">
              {text}
            </p>
            {showBooking && <div data-reveal style={delay(240)} className="mt-7">
              <a href={PATHS.bookOnline} className="btn btn-outline">
                Plan Your Event →
              </a>
            </div>}
            {after ? (
              <div data-reveal style={delay(360)} className="mt-6">
                {after}
              </div>
            ) : null}
          </div>
        </div>
      </div>
    </section>
  );
}
