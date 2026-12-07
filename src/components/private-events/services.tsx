import { ServiceBlock } from "@/components/corporate/service-block";
import { LinkedCopy } from "@/components/home/linked-copy";
import { BLOCKS, PHOTOS } from "./content";
export function PrivateEventServices() {
  return <section data-testid="private-s2" aria-label="Event planning services" className="compact-family private-services bg-ivory">{BLOCKS.map((b,i) => <ServiceBlock key={b.heading} id={`private-service-${i}`} heading={b.heading} text={<LinkedCopy text={b.text} links={b.links} />} photo={PHOTOS[i] ?? PHOTOS[0]} photoLabel={b.heading} showBooking={false} compact />)}</section>;
}