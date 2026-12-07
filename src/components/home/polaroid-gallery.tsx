import { useEffect, useRef, type CSSProperties, type RefObject } from "react";
import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

// Alison Mae cluster on a 600 × 660 stage: three polaroids stepping down diagonally, each
// overlapping the one before, tilts −4 / +3 / −2. `drift` = parallax amplitude in px: the middle
// frame travels ±2px and the outer frames ±12px, so they separate by ~20px across the scroll.
const FRAMES = [
  { label: "Polaroid 1 — couple, black and white — 1:1", x: 0, y: 0, w: 280, tilt: -4, z: 1, drift: 12, photo: PHOTOS.galleryCouple },
  { label: "Polaroid 2 — celebration, black and white — 1:1", x: 150, y: 170, w: 300, tilt: 3, z: 3, drift: 2, photo: PHOTOS.galleryCelebration },
  { label: "Polaroid 3 — ceremony, black and white — 1:1", x: 320, y: 340, w: 270, tilt: -2, z: 2, drift: 12, photo: PHOTOS.galleryCeremony },
] as const;

const LIST = ["Weddings", "Cultural Celebrations", "Corporate & Social", "Milestones"];

const pct = (v: number, of: number) => `${(v / of) * 100}%`;

function useParallax(stage: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const el = stage.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const layers = Array.from(el.querySelectorAll<HTMLElement>("[data-parallax]"));
    let frame = 0;
    const update = () => {
      frame = 0;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      // −1 when the stage enters at the bottom, +1 when it leaves at the top
      const p = Math.max(-1, Math.min(1, (vh / 2 - (r.top + r.height / 2)) / (vh / 2 + r.height / 2)));
      layers.forEach((layer) => {
        const d = Number(layer.dataset["parallax"] ?? 0);
        layer.style.transform = `translate3d(0, ${(-p * d).toFixed(2)}px, 0)`;
      });
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      if (frame) cancelAnimationFrame(frame);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [stage]);
}

export function PolaroidGallery() {
  const stage = useRef<HTMLDivElement>(null);
  useParallax(stage);

  return (
    <section aria-labelledby="gallery-caption" className="relative isolate overflow-hidden bg-ink text-ivory">
      {/* Full-bleed reception photo, darkened */}
      <img
        src={PHOTOS.galleryReception.src}
        alt=""
        width={PHOTOS.galleryReception.width}
        height={PHOTOS.galleryReception.height}
        loading="lazy"
        decoding="async"
        className="absolute inset-0 -z-10 size-full object-cover"
      />
      <div className="absolute inset-0 -z-10 bg-[color-mix(in_oklab,var(--ink)_62%,transparent)]" aria-hidden="true" />

      <div className="container-bl section-pad grid items-center gap-16 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)] lg:gap-12">
        {/* Left: giant stacked caps list on thin rules, caption and button below */}
        <div>
          <ul aria-label="What we plan" className="border-t border-ivory/40">
            {LIST.map((item, i) => (
              <li
                key={item}
                data-reveal
                style={delay(i * 120)}
                className="border-b border-ivory/40 py-4 font-display text-[30px] font-light uppercase leading-[36px] text-ivory md:py-5 md:text-[40px] md:leading-[46px] xl:text-[42px] xl:leading-[48px]"
              >
                {item}
              </li>
            ))}
          </ul>
          <p id="gallery-caption" data-reveal style={delay(480)} className="mt-10 font-display text-[28px] italic leading-[36px] text-ivory md:text-[32px] md:leading-[40px]">
            Imagine yours here.
          </p>
          <div data-reveal style={delay(600)} className="mt-8">
            <a href={PATHS.gallery} className="btn btn-light">
              View Our Gallery
            </a>
          </div>
        </div>

        {/* Right: diagonal polaroid cluster */}
        <div ref={stage} className="relative mx-auto aspect-[600/660] w-full max-w-[560px]">
          {FRAMES.map((f, i) => (
            <div
              key={f.label}
              data-reveal
              className="polaroid-slot absolute"
              style={{ left: pct(f.x, 600), top: pct(f.y, 660), width: pct(f.w, 600), zIndex: f.z, ...delay(i * 150) }}
            >
              <div data-parallax={f.drift}>
                <figure className="polaroid polaroid-inner" style={{ "--tilt": `${f.tilt}deg` } as CSSProperties}>
                  <Placeholder label={f.label} photo={f.photo} bw ratio="1 / 1" reveal={false} />
                </figure>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
