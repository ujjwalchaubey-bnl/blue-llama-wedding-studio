import chicagoStyleWeddings from "@/assets/press/press_chicago_style_weddings.png.asset.json";
import ilea from "@/assets/press/press_ilea.png.asset.json";
import partySlate from "@/assets/press/press_partyslate.png.asset.json";
import southAsianBride from "@/assets/press/press_south_asian_bride.png.asset.json";
import styleMePretty from "@/assets/press/press_style_me_pretty.png.asset.json";
import theKnot from "@/assets/press/press_the_knot.png.asset.json";
import weddingRule from "@/assets/press/press_wedding_rule.png.asset.json";

/**
 * Aubrey & Brandon press strip: no heading, one centred row. Each name is that publication's
 * own logo file (from its website, or the badge shown on bluellama.events), never redrawn.
 * `h` sets the optical size so the row reads evenly.
 */
const PRESS = [
  { name: "Style Me Pretty", src: styleMePretty.url, w: 318, h: 91, cls: "h-9 md:h-10" },
  { name: "The Knot Best of Weddings", src: theKnot.url, w: 397, h: 396, cls: "h-[72px] rounded-full md:h-20" },
  { name: "Wedding Rule", src: weddingRule.url, w: 245, h: 40, cls: "h-6" },
  { name: "PartySlate", src: partySlate.url, w: 590, h: 54, cls: "h-3.5 md:h-4" },
  { name: "Chicago Style Weddings", src: chicagoStyleWeddings.url, w: 350, h: 49, cls: "h-5" },
  { name: "South Asian Bride", src: southAsianBride.url, w: 1024, h: 51, cls: "h-2.5" },
  { name: "ILEA", src: ilea.url, w: 280, h: 55, cls: "h-6" },
] as const;

export function FeaturedIn() {
  return (
    <section aria-label="As featured in" className="bg-ivory py-16 md:py-20">
      <ul
        data-reveal
        className="container-bl flex flex-wrap items-center justify-center gap-x-12 gap-y-10 xl:flex-nowrap xl:justify-between xl:gap-x-8"
      >
        {PRESS.map((p) => (
          <li key={p.name} className="shrink-0">
            <img
              src={p.src}
              alt={p.name}
              width={p.w}
              height={p.h}
              loading="lazy"
              className={`w-auto mix-blend-multiply ${p.cls}`}
            />
          </li>
        ))}
      </ul>
    </section>
  );
}
