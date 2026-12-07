import type { Run } from "./content";

/** Jean's sentence with its links kept in place. */
export function Runs({ runs }: { runs: Run[] }) {
  return (
    <>
      {runs.map((run, i) => {
        const cls = run.italic ? "em-blue" : undefined;
        if (!run.href) {
          return cls ? (
            <span key={i} className={cls}>
              {run.text}
            </span>
          ) : (
            run.text
          );
        }
        return (
          <a
            key={i}
            href={run.href}
            {...(run.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
            className={`link-inline ${cls ?? ""}`}
          >
            {run.text}
          </a>
        );
      })}
    </>
  );
}
