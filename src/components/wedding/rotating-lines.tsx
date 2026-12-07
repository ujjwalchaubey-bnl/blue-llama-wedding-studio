import { Pause, Play } from "lucide-react";
import { useEffect, useState } from "react";
import type { RotatingLine } from "./content";

/**
 * Emily Dumont "love notes" mechanism: a small italic label, then one line at a time, each fading
 * in with a small rise. Pauses on hover, on focus and with the button; reduced-motion visitors get
 * the first line and the same button.
 */
export function RotatingLines({
  label,
  lines,
  interval,
}: {
  label: string;
  lines: readonly RotatingLine[];
  interval: number;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [held, setHeld] = useState(false);

  // Decided after mount: the server cannot read the visitor's motion setting.
  useEffect(() => {
    setPlaying(!window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (!playing || held || lines.length < 2) return;
    const id = setInterval(() => setIndex((i) => (i + 1) % lines.length), interval);
    return () => clearInterval(id);
  }, [playing, held, lines.length, interval]);

  const line = lines[index];
  return (
    <div
      className="text-center"
      data-testid="rotating-lines"
      onMouseEnter={() => setHeld(true)}
      onMouseLeave={() => setHeld(false)}
      onFocus={() => setHeld(true)}
      onBlur={() => setHeld(false)}
    >
      <p className="font-display text-[24px] italic leading-[30px] text-gold">{label}</p>
      <div className="mt-4 flex min-h-[102px] items-center justify-center">
        <div key={index} className="wp-line">
          <p className="font-display text-[22px] italic leading-[30px] text-ink md:text-[26px] md:leading-[34px]">
            {line?.text}
          </p>
          {line?.by ? <p className="eyebrow mt-4 text-ink">{line.by}</p> : null}
        </div>
      </div>
      <button
        type="button"
        onClick={() => setPlaying((p) => !p)}
        aria-label={playing ? "Pause rotating lines" : "Play rotating lines"}
        className="mx-auto mt-1 flex size-11 items-center justify-center text-ink/60 transition-colors hover:text-ink"
      >
        {playing ? (
          <Pause className="size-3" strokeWidth={1.25} aria-hidden="true" />
        ) : (
          <Play className="size-3" strokeWidth={1.25} aria-hidden="true" />
        )}
      </button>
    </div>
  );
}
