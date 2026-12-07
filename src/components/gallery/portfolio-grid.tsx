import { Placeholder } from "@/components/home/placeholder";
import { useLightbox } from "./lightbox";
import type { PortfolioPhoto } from "./portfolio-content";

export function PortfolioGrid({ photos }: { photos: readonly PortfolioPhoto[] }) {
  const open = useLightbox();
  return <div className="portfolio-columns" data-testid="portfolio-grid">
    {photos.map((photo, i) => <button key={photo.src} type="button" aria-label="Open photograph" className="portfolio-tile" onClick={() => open(photo)}>
      <Placeholder photo={photo} label={photo.alt} ratio={`${photo.width} / ${photo.height}`} eager={i === 0} reveal={false} />
    </button>)}
  </div>;
}
