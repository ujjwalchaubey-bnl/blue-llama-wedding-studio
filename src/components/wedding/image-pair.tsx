import { useRef } from "react";
import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { useParallax } from "@/hooks/use-parallax";
import { ROTATING_LINES, ROTATING_LINES_INTERVAL_MS } from "./content";
import { RotatingLines } from "./rotating-lines";

/**
 * Emily Dumont image pair: a large tall photo flush to the left edge, a smaller one on the right
 * sitting higher and crossing 56px into the statement above, and between hairlines under it one
 * rotating line. Only the smaller photo drifts on scroll (24px), on a wrapper of its own.
 */
export function ImagePair() {
  const drift = useRef<HTMLDivElement>(null);
  useParallax(drift, 24);
  return (
    <section aria-label="The Blue Llama way" className="relative z-10 flow-root bg-paper pb-[72px]">
      <div className="-mt-14 grid gap-10 md:grid-cols-[minmax(0,38fr)_minmax(0,62fr)] md:gap-0">
        <div className="pr-8 md:pr-0 md:pt-[160px]">
          <Placeholder
            label="Image pair — reception room, large — 4:5"
            photo={PHOTOS.specialDetail}
            ratio="4 / 5"
            position="30% 50%"
          />
        </div>
        <div className="flex flex-col px-8 md:pl-[10%] md:pr-[max(32px,calc((100vw-1200px)/2))]">
          <div className="ml-auto w-[70%] md:w-[54%]">
            <div ref={drift} data-parallax="">
              <Placeholder
                label="Image pair — table detail, smaller and higher — 5:6"
                photo={PHOTOS.specialTables}
                ratio="5 / 6"
                position="50% 22%"
                delay={120}
              />
            </div>
          </div>
          <div className="mt-12 flex flex-1 items-center gap-6 md:mt-6">
            <span className="hidden h-px flex-1 bg-ink/35 lg:block" aria-hidden="true" />
            <div className="w-full flex-none lg:w-[420px]">
              <RotatingLines label="The Blue Llama way" lines={ROTATING_LINES} interval={ROTATING_LINES_INTERVAL_MS} />
            </div>
            <span className="hidden h-px flex-1 bg-ink/35 lg:block" aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}
