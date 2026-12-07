import { Fragment } from "react";
import { delay } from "@/components/home/motion";
import { LINK_ROWS } from "./content";

/** Jean's own link row, restyled only: two centred lines of text links with gold dividers. */
export function LinkRow() {
  return (
    <nav aria-label="Planners by city" className="bg-ivory py-14 lg:py-16">
      <div className="container-bl">
        {LINK_ROWS.map((row, r) => (
          <p
            key={r}
            data-reveal
            style={delay(r * 120)}
            className="flex flex-col items-center justify-center font-sans text-[12px] font-medium uppercase tracking-[0.18em] text-ink sm:grid sm:grid-cols-[1fr_auto_1fr]"
          >
            {row.map((link, i) => (
              <Fragment key={link.text}>
                {i > 0 ? (
                  <span aria-hidden="true" className="mx-6 hidden text-gold sm:inline">
                    |
                  </span>
                ) : null}
                <a href={link.href} className={`team-link inline-flex min-h-11 items-center ${i === 0 ? "sm:justify-self-end" : "sm:justify-self-start"}`}>
                  <span className="link-gold">{link.text}</span>
                </a>
              </Fragment>
            ))}
          </p>
        ))}
      </div>
    </nav>
  );
}
