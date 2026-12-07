import { delay } from "@/components/home/motion";
import { FEATURED, FEATURED_TITLE, VIEW_LABEL } from "./content";
import { useLightbox } from "./lightbox";
import { PhotoButton } from "./photo-button";

// Each card sits a little lower than the one before it (Aubrey & Brandon's offset columns).
const DROP = ["", "md:mt-6", "md:mt-12"];

/**
 * Aubrey & Brandon "Featured Galleries": a centred serif heading, then portrait cards stepping
 * down to the right. One large card for every gallery — 3:4 photo, serif title, caps link. The
 * titles are prototype samples until Jean supplies the real event names.
 */
export function Featured() {
  const open = useLightbox();
  return (
    <section aria-labelledby="gallery-featured" className="bg-ivory py-12">
      <div className="container-bl">
        <h2 id="gallery-featured" data-reveal className="type-h2 text-center font-light">
          {FEATURED_TITLE}
        </h2>
        <ul className="mt-8 grid items-start gap-12 md:grid-cols-3 md:gap-6 xl:gap-12">
          {FEATURED.map((card, i) => (
            <li key={card.id} data-testid="featured-card" data-reveal style={delay(i * 120)} className={`mx-auto w-full max-w-[368px] ${DROP[i] ?? ""}`}>
              <PhotoButton photo={card.photo} label="Featured gallery — 3:4 portrait" reveal={false} className="w-full" frameClassName="aspect-[3/4]" />
              <h3 className="mt-5 font-display text-[26px] font-normal leading-[32px] text-ink">{card.caption}</h3>
              <button type="button" onClick={() => open(card.photo)} className="mt-1 inline-flex min-h-11 cursor-pointer items-center">
                <span className="link-rule-gold text-ink">{VIEW_LABEL} →</span>
              </button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
