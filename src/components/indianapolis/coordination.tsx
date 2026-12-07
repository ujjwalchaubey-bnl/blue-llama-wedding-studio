import { LinkedCopy } from "@/components/home/linked-copy";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { BLOCKS, PHOTOS } from "./content";
export function IndianapolisCoordination() {
  const block = BLOCKS[1];
  return <section data-testid="indy-s3" className="indy-coordination relative z-10 bg-ivory"><div className="container-bl editorial-split"><div data-reveal><h2 className="eyebrow">{block.heading}</h2><p className="indy-coordination-lead font-display mt-6"><LinkedCopy text={block.lead} links={block.leadLinks} /></p><p className="type-body mt-7">{block.text}</p><a className="link-rule-gold mt-7 inline-block" href={PATHS.weddingPlanning}>Read More →</a></div><Placeholder photo={PHOTOS[1]} label={PHOTOS[1].alt} className="indy-coordination-photo" ratio="3 / 4" /></div></section>;
}