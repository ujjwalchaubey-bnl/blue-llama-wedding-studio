import { Placeholder } from "@/components/home/placeholder";
import { INTRO, PHOTOS } from "./content";
export function PublicationsHero() {
  return <section data-testid="pub-s1" className="pub-hero bg-ivory"><div className="container-bl editorial-split"><div className="text-center"><p className="eyebrow">As featured in</p><h1 className="type-h1 mt-5">Publications</h1><div className="type-body mx-auto mt-8 max-w-[440px] space-y-6">{INTRO.map(p => <p key={p}>{p}</p>)}</div></div><Placeholder photo={PHOTOS[0]} label="Cultural wedding portrait" eager reveal={false} className="pub-hero-photo new-photo-load" ratio="3 / 2" /></div></section>;
}