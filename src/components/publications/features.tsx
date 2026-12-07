import { ServiceBlock } from "@/components/corporate/service-block";
import { FEATURES, PHOTOS } from "./content";
export function PublicationFeatures() {
  return <section data-testid="pub-s3" aria-label="Publication features" className="compact-family bg-ivory">{FEATURES.map((f, i) => <ServiceBlock key={f.heading} id={`pub-feature-${i}`} heading={f.heading} headingClassName="font-display text-[30px] leading-tight" text={<><span className="eyebrow text-gold">{f.year}</span><br /><a className="link-rule-gold mt-4 inline-block" href={f.href}>{f.text} →</a></>} photo={PHOTOS[f.photo]} photoLabel={f.heading} compact showBooking={false} last={false} />)}</section>;
}