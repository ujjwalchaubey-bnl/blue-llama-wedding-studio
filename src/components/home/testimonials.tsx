import { ArrowLeft, ArrowRight } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { testimonialOffset, testimonialTravel } from "./testimonial-scroll";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";

// Placeholder quotes only — real quotes from Jean's couples replace these. Never invent quotes.
// Photos are real couples from Jean's gallery; they are not the authors of these placeholder words.
const SLIDES = [PHOTOS.love1, PHOTOS.love2, PHOTOS.love3].map((photo, i) => ({
  id: i + 1,
  photo,
  label: `Testimonial ${i + 1} — couple portrait — 1:1`,
  quote: "Testimonial coming soon — real words from a Blue Llama couple will live here.",
  name: "A Blue Llama Couple",
}));

export function Testimonials() {
  const sectionRef = useRef<HTMLElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const [layout, setLayout] = useState({ height: 0, top: 0, travel: 0, reduced: true });
  const [index, setIndex] = useState(0);
  const count = SLIDES.length;

  useEffect(() => {
    const section = sectionRef.current;
    const stage = stageRef.current;
    const viewport = viewportRef.current;
    const track = trackRef.current;
    if (!section || !stage || !viewport || !track) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    let travel = 0;
    let top = 0;
    const paint = () => {
      frame = 0;
      if (preference.matches) return;
      const start = section.getBoundingClientRect().top + window.scrollY - top;
      const offset = testimonialOffset(window.scrollY, start, travel);
      track.style.transform = `translateX(${-offset}px)`;
      const first = track.children.item(0);
      const stride = first
        ? first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap)
        : 1;
      setIndex(offset >= travel ? count - 1 : Math.min(count - 1, Math.floor(offset / stride)));
    };
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(paint);
    };
    const measure = () => {
      travel = testimonialTravel(
        track.scrollWidth,
        track.children.item(0)?.getBoundingClientRect().width ?? viewport.clientWidth,
      );
      const header = document.querySelector("header");
      const headerHeight = header?.getBoundingClientRect().height ?? 0;
      top = Math.min(headerHeight, window.innerHeight - stage.offsetHeight);
      setLayout({ height: stage.offsetHeight + travel, top, travel, reduced: preference.matches });
      if (preference.matches) {
        track.style.transform = "translateX(0px)";
        setIndex(0);
      } else schedule();
    };
    const observer = new ResizeObserver(measure);
    observer.observe(stage);
    observer.observe(viewport);
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    preference.addEventListener("change", measure);
    measure();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
      preference.removeEventListener("change", measure);
    };
  }, [count]);

  const go = (step: 1 | -1) => {
    const section = sectionRef.current;
    const track = trackRef.current;
    const first = track?.children.item(0);
    if (!section || !track || !first) return;
    const stride =
      first.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap);
    const target = Math.max(0, Math.min(index + step, count - 1));
    const offset = Math.min(target * stride, layout.travel);
    if (layout.reduced) {
      track.style.transform = `translateX(${-offset}px)`;
      setIndex(target);
    } else {
      window.scrollTo({
        top: section.getBoundingClientRect().top + window.scrollY - layout.top + offset,
        behavior: "smooth",
      });
    }
  };

  return (
    <section
      ref={sectionRef}
      aria-labelledby="love-notes-title"
      data-testid="testimonials"
      className="relative bg-sand"
      style={layout.reduced ? undefined : { height: layout.height || undefined }}
    >
      <div
        ref={stageRef}
        className="overflow-hidden bg-sand py-8 [@media(min-width:768px)_and_(max-height:800px)]:py-4"
        style={layout.reduced ? undefined : { position: "sticky", top: layout.top }}
      >
        <div className="container-bl">
          <h2 id="love-notes-title" className="type-display [@media(min-width:768px)_and_(max-height:800px)]:text-[72px] [@media(min-width:768px)_and_(max-height:800px)]:leading-[76px]">
            Love notes from our couples.
          </h2>

          <div
            className="mt-8 [@media(min-width:768px)_and_(max-height:800px)]:mt-6"
            role="region"
            aria-roledescription="carousel"
            aria-label="Love notes from our couples"
          >
            {/* Viewport runs from the track start to the right edge of the screen */}
            <div
              ref={viewportRef}
              data-testid="love-viewport"
              className="mr-[calc((min(100vw,1264px)-100vw)/2-32px)] overflow-hidden"
            >
              <ol
                data-testid="love-track"
                ref={trackRef}
                className="flex gap-(--card-gap) will-change-transform motion-reduce:transition-none! [--card-gap:24px] [--card-w:min(300px,calc(100vw-96px))] md:[--card-gap:40px] md:[--card-w:360px] xl:[--card-w:416px]"
              >
                {SLIDES.map((s, i) => (
                  <li
                    key={s.id}
                    role="group"
                    aria-roledescription="slide"
                    aria-label={`${s.id} of ${count}`}
                    data-slide={i}
                    className="relative w-(--card-w) shrink-0 pt-14"
                  >
                    <Placeholder
                      label={s.label}
                      photo={s.photo}
                      ratio="1 / 1"
                      reveal={false}
                      className="absolute left-1/2 top-0 z-10 w-[56%] -translate-x-1/2"
                    />
                    <div className="border border-ink px-8 pb-12 pt-[calc(56%-56px+48px)] md:px-14 md:pb-14 [@media(min-width:768px)_and_(max-height:800px)]:pb-8">
                      <blockquote className="font-display text-[22px] leading-[31px] text-ink">
                        &ldquo;{s.quote}&rdquo;
                      </blockquote>
                      <p className="mt-4 font-sans text-[11px] font-medium uppercase leading-[16px] tracking-[0.14em] text-ink">
                        {s.name}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            <div className="mt-6 flex items-center gap-6">
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={() => go(-1)}
                disabled={index === 0}
                aria-label="Previous love note"
                className="flex h-11 w-12 items-center justify-center text-ink transition-opacity hover:opacity-60"
              >
                <ArrowLeft className="size-7" strokeWidth={0.9} aria-hidden="true" />
              </Button>
              <Button
                variant="ghost"
                size="icon"
                type="button"
                onClick={() => go(1)}
                disabled={index === count - 1}
                aria-label="Next love note"
                className="flex h-11 w-12 items-center justify-center text-ink transition-opacity hover:opacity-60"
              >
                <ArrowRight className="size-7" strokeWidth={0.9} aria-hidden="true" />
              </Button>
              <p className="sr-only" aria-live="off">
                Love note {index + 1} of {count}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
