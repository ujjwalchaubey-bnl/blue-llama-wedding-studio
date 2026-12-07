import { delay } from "@/components/home/motion";
import { INTRO } from "./content";

/**
 * Alison Mae experience statement: one centred column on white — small label, the statement set
 * large in serif with one italic phrase, then a calm paragraph. No photo.
 */
export function Statement() {
  return (
    <section aria-labelledby="wp-statement" className="bg-ivory pb-[128px] pt-[72px] md:pb-[152px] md:pt-24">
      <div className="container-bl text-center">
        <p data-reveal className="eyebrow text-ink">
          A Letter Before the Details
        </p>
        <h2 id="wp-statement" data-reveal style={delay(120)} className="type-h2 mx-auto mt-10 max-w-[880px] text-balance">
          {INTRO.statementLead} <span className="em-blue">{INTRO.statementEmphasis}</span>
        </h2>
        <p data-reveal style={delay(240)} className="type-body mx-auto mt-12 max-w-[560px]">
          {INTRO.serve}
        </p>
      </div>
    </section>
  );
}
