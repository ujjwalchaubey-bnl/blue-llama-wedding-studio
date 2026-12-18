import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

const STEPS = [
  {
    n: "One",
    photo: PHOTOS.stepConsultation,
    bw: true,
    position: "50% 50%",
    text: "Meet us at our office just off Monument Circle, or talk by phone. The first consultation is free.",
  },
  {
    n: "Two",
    photo: PHOTOS.stepDesign,
    bw: false,
    position: "35% 50%",
    text: "Design is at our foundation. We offer 3D event design so you can see your vision before the day.",
  },
  {
    n: "Three",
    photo: PHOTOS.stepDress,
    bw: false,
    position: "50% 50%",
    text: "On the day, we are your advocate, making sure every detail is executed just as you planned.",
  },
] as const;

/**
 * Emily Dumont process: three identical columns — number in caps, a near-square photo, the full
 * step text — split by thin dark vertical lines. First photo black and white, the others colour.
 */
export function HowItWorks() {
  return (
    <section aria-labelledby="how-title" className="bg-ivory py-16 md:py-20">
      <div className="container-bl">
        <div className="mx-auto max-w-[760px] text-center">
          <p data-reveal className="eyebrow text-ink">
            Working Together Is Simple
          </p>
          <h2 id="how-title" data-reveal style={delay(120)} className="type-h2 mt-6">
            Tell us your dream. We&rsquo;ll handle <span className="em-blue">the rest.</span>
          </h2>
        </div>

        <ol className="mt-12 grid gap-16 md:grid-cols-3 md:gap-0 xl:mt-12">
          {STEPS.map((s, i) => {
            const step = 240 + i * 150; // left → right, 150ms apart
            return (
              <li key={s.n} className="flex flex-col items-center text-center">
                <div className={"relative flex w-full flex-col items-center" + (i > 0 ? " md:border-l md:border-ink" : "")}>
                  <p data-reveal style={delay(step)} className="font-sans text-[22px] font-light uppercase leading-[28px] tracking-[0.08em] text-ink md:text-[24px]">
                    {s.n}
                  </p>
                  <Placeholder
                    label={`Step ${i + 1} — near-square photo — 4:5`}
                    photo={s.photo}
                    bw={s.bw}
                    position={s.position}
                    ratio="4 / 5"
                    delay={step + 120}
                    className="mt-8 w-[64%] max-w-[220px]"
                  />
                </div>
                <p data-reveal style={delay(step + 240)} className="type-body mt-6 max-w-[30ch]">
                  {s.text}
                </p>
              </li>
            );
          })}
        </ol>

        <div data-reveal className="mt-12 text-center">
          <a href={PATHS.bookOnline} className="btn btn-primary">
            Inquire
          </a>
        </div>
      </div>
    </section>
  );
}
