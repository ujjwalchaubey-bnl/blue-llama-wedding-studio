import { Fragment } from "react";
import { delay } from "@/components/home/motion";
import { CHIPS } from "./content";

// Two balanced lines on desktop (four names, then three); one name per line on phones.
const ROWS = [CHIPS.slice(0, 4), CHIPS.slice(4)];

/**
 * Blue Llama's own element: a centred label between two short gold lines, then the seven kinds of
 * event set as one flowing serif sentence, each name divided by a small gold dot and fading in
 * 80ms after the last. No boxes, nothing else.
 */
export function WhatWePlan() {
  return (
    <section aria-labelledby="cs-plan" className="bg-sand py-[72px] lg:py-24">
      <div className="container-bl text-center">
        <span data-reveal="line" className="divider-gold" aria-hidden="true" />
        <h2 id="cs-plan" data-reveal className="eyebrow mt-8 text-ink">
          What We Plan
        </h2>
        <ul
          data-testid="plan-chips"
          className="mt-8 font-display text-[26px] font-light leading-[40px] text-ink md:text-[38px] md:leading-[58px]"
        >
          {ROWS.map((row, r) => (
            <li key={r} className="md:mt-2 md:first:mt-0">
              <ul className="flex flex-col items-center md:flex-row md:justify-center">
                {row.map((item, i) => {
                  const n = r * 4 + i;
                  return (
                    <Fragment key={item}>
                      {i > 0 ? (
                        <li aria-hidden="true" className="mx-6 hidden size-[5px] shrink-0 rounded-full bg-gold md:block" />
                      ) : null}
                      <li data-reveal style={delay(n * 80)} className={n % 2 === 1 ? "italic" : undefined}>
                        {item}
                      </li>
                    </Fragment>
                  );
                })}
              </ul>
            </li>
          ))}
        </ul>
        <span data-reveal="line" className="divider-gold mt-10" aria-hidden="true" />
      </div>
    </section>
  );
}
