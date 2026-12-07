import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { FAQS } from "./content";

/**
 * Aubrey & Brandon FAQ block on Warm Sand: a photo left (set lower), the "FAQs" heading and
 * centred questions in the middle, a wider photo right (set higher, flush to the edge).
 * Ours opens and closes as an accordion, first question open.
 */
export function FaqTeaser() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section aria-labelledby="wp-faq" className="overflow-hidden bg-sand pb-[72px] md:pb-24 xl:pb-[120px]">
      <div className="grid grid-cols-2 items-start gap-x-6 gap-y-12 lg:grid-cols-[minmax(0,27fr)_minmax(0,40fr)_minmax(0,33fr)] lg:gap-0">
        <div className="pl-8 lg:pl-[max(32px,calc((100vw-1400px)/2))] lg:pt-[176px]">
          <Placeholder
            label="FAQ — candlelit tablescape — 2:3"
            photo={PHOTOS.specialFlorals}
            ratio="2 / 3"
            className="lg:ml-auto lg:max-w-[320px]"
          />
        </div>

        <div className="col-span-2 px-8 text-center max-lg:order-first pt-[72px] lg:col-span-1 lg:px-12">
          <h2 id="wp-faq" data-reveal className="type-h1">
            FAQs
          </h2>
          <ul data-reveal className="mx-auto mt-8 max-w-[520px]">
            {FAQS.map((f, i) => {
              const isOpen = open === i;
              const panel = `${base}-faq-${i}`;
              return (
                <li key={f.q} className="border-b border-ink/25">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={panel}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="type-nav flex min-h-11 w-full items-center justify-center gap-4 py-6 text-ink"
                  >
                    <span className="text-balance">{f.q}</span>
                    <Plus className="acc-icon size-4 shrink-0" strokeWidth={1.25} aria-hidden="true" />
                  </button>
                  <div id={panel} className="acc-panel" data-open={isOpen ? "true" : "false"} inert={!isOpen}>
                    <div className="overflow-hidden">
                      <p className="type-body pb-8">{f.a}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ul>
          <a href={PATHS.faq} className="link-rule-gold mt-10 text-ink">
            See All Questions →
          </a>
        </div>

        <div className="pr-8 lg:pr-0">
          <Placeholder
            label="FAQ — bride with her wedding party — 4:5"
            photo={PHOTOS.closingPortrait}
            ratio="4 / 5"
            position="50% 40%"
            delay={120}
          />
        </div>
      </div>
    </section>
  );
}
