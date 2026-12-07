import { PhotoButton } from "@/components/gallery/photo-button";
import { GRID } from "./content";
export function PrivateEventGrid() {
  return <section data-testid="private-s3" className="private-grid-section relative z-10 bg-sand"><div className="container-bl"><h2 className="eyebrow mb-8">Our Events</h2><div className="private-grid">{GRID.map((photo,i) => <PhotoButton key={photo.src} photo={photo} label={photo.alt} reveal={false} className={`private-tile private-tile-${i + 1}`} frameClassName="border-[6px] border-ivory" />)}</div></div></section>;
}