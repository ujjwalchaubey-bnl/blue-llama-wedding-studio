import { FEATURES } from "./content";
export function PressStrip() {
  return <section data-testid="pub-s2" aria-label="Featured publications" className="pub-press bg-ivory"><div className="container-bl flex flex-col items-center justify-center gap-8 md:flex-row md:gap-20">{FEATURES.map(f => <a key={f.heading} className="pub-press-name font-display text-[28px] text-ink/65 transition-colors hover:text-ink" href={f.href}>{f.heading}</a>)}</div></section>;
}