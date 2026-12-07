import { Placeholder } from "@/components/home/placeholder";
import { RIBBON } from "./content";
export function PublicationRibbon() {
  return <section data-testid="pub-s5" aria-label="Covers and moments" className="grid grid-cols-3 md:grid-cols-6">{RIBBON.map(p => <Placeholder key={p.src} photo={p} label={p.alt} ratio="1 / 1" />)}</section>;
}