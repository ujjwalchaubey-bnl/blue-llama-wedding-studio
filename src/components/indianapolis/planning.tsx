import { LinkedCopy } from "@/components/home/linked-copy";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { BLOCKS, PHOTOS } from "./content";
export function IndianapolisPlanning() {
  const block = BLOCKS[0];
  return <section data-testid="indy-s2" className="indy-planning bg-sand"><div className="container-bl"><div className="indy-planning-row grid items-center border-y border-ink/25"><Placeholder photo={PHOTOS[0]} label={PHOTOS[0].alt} ratio="3 / 4" /><div data-reveal><h2 className="eyebrow">{block.heading}</h2><p className="mt-6 font-display text-[28px] italic leading-tight">{block.lead}</p><p className="type-body mt-6"><LinkedCopy text={block.text} links={block.links} /></p><a className="link-rule-gold mt-7 inline-block" href={PATHS.weddingPlanning}>Read More →</a></div></div></div></section>;
}