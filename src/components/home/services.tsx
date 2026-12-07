import { Plus } from "lucide-react";
import { useId, useState } from "react";
import { delay } from "./motion";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";

// Panel text is Jean's own wording from her Wedding Planning and Corporate & Social pages.
const ROWS = [
  {
    title: "Unforgettable Weddings",
    text: "Whether you’re looking for full-service wedding planning or expert coordination leading up to the big day, our team is here to ensure your wedding is thoughtfully planned, beautifully executed, and completely stress-free.",
    link: "Wedding Planning",
    href: PATHS.weddingPlanning,
  },
  {
    title: "Milestones & Celebrations",
    text: "Whether you’re hosting a corporate function, book launch, or celebratory party, our team ensures every detail is thoughtfully planned, expertly managed, and seamlessly executed.",
    link: "Corporate & Social Event Planning",
    href: PATHS.corporateSocial,
  },
  {
    title: "Corporate Events & Parties",
    text: "Remember that an “occasion” can speak to any number of different events including conferences, product launches and fashion shows. Show your staff how much you appreciate them.",
    link: "Corporate & Social Event Planning",
    href: PATHS.corporateSocial,
  },
] as const;

function Accordion() {
  const [open, setOpen] = useState<number | null>(null);
  const base = useId();
  return (
    <ul data-reveal style={delay(360)} className="mt-12 max-w-[440px] xl:mt-14">
      {ROWS.map((r, i) => {
        const isOpen = open === i;
        const panel = `${base}-panel-${i}`;
        return (
          <li key={r.title} className={i < ROWS.length - 1 ? "border-b border-ink" : ""}>
            <button
              type="button"
              aria-expanded={isOpen}
              aria-controls={panel}
              onClick={() => setOpen(isOpen ? null : i)}
              className="flex w-full items-center gap-4 py-8 text-left font-sans text-[13px] font-medium uppercase leading-[18px] tracking-[0.14em] text-llama"
            >
              <Plus className="acc-icon size-4 shrink-0" strokeWidth={1.25} aria-hidden="true" />
              {r.title}
            </button>
            <div id={panel} className="acc-panel" data-open={isOpen ? "true" : "false"}>
              <div className="overflow-hidden">
                <div className="pb-8 pl-8">
                  <p className="type-body">{r.text}</p>
                  <a href={r.href} className="link-inline type-nav mt-4 inline-block" tabIndex={isOpen ? 0 : -1}>
                    {r.link}
                  </a>
                </div>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

/**
 * Emily Dumont services block: text column left (~57%) with three accordion rows on thin dark
 * rules; one tall black-and-white photo right (~43%), flush to the screen edge and the section
 * top. The booking button straddles the photo's left and bottom edges.
 */
export function Services() {
  return (
    <section aria-labelledby="services-title" className="relative bg-ivory">
      <div className="grid lg:grid-cols-[minmax(0,57fr)_minmax(0,43fr)]">
        <div className="px-8 pb-16 pt-[72px] md:pt-24 lg:pb-[200px] lg:pl-[max(32px,calc((100vw-1200px)/2))] lg:pr-16 xl:pt-[96px]">
          <h2 id="services-title" data-reveal className="type-h2 max-w-[560px]">
            Every detail, handled.
            <br />
            <span className="em-blue">Your only job is to enjoy it.</span>
          </h2>
          <p data-reveal style={delay(120)} className="type-body mt-8 max-w-[540px]">
            From the first consultation to the last dance, we plan every detail — design, vendors,
            timelines, and the day itself — so you can be a guest at your own event.
          </p>
          <Accordion />
        </div>

        <div className="relative pb-14 lg:pb-0">
          <div className="relative aspect-[4/5] sm:aspect-[4/3] lg:absolute lg:inset-x-0 lg:top-0 lg:bottom-[120px] lg:aspect-auto">
            <Placeholder
              label="Services — ceremony in garlands, black and white — full height"
              photo={PHOTOS.doorWedding}
              bw
              position="50% 30%"
              className="absolute inset-0"
            />
            <a
              href={PATHS.bookOnline}
              className="btn btn-primary absolute bottom-0 left-1/2 z-10 w-[min(320px,80%)] -translate-x-1/2 translate-y-1/2 py-7 lg:left-0 lg:w-[360px] lg:-translate-x-[45%]"
            >
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
