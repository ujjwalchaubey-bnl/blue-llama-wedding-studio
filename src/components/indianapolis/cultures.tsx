import { Marquee } from "@/components/home/marquee";
import { CULTURES } from "./content";
export function Cultures() {
  return <section data-testid="indy-s4" className="bg-ivory"><div className="bg-ink py-8 text-ivory"><Marquee label="Blue Llama Events" duration={40}><span className="whitespace-nowrap pr-[.4em] font-display text-[9vw] uppercase leading-[1.1]">Blue Llama Events</span></Marquee></div><div className="container-bl py-16 text-center"><h2 className="eyebrow">Cultures we plan</h2><ul className="mt-8 flex flex-wrap justify-center gap-3">{CULTURES.map(c => <li key={c} className="eyebrow min-w-[120px] border border-gold px-5 py-4">{c}</li>)}</ul></div></section>;
}