import { RIBBON } from "./content";
import { PhotoButton } from "./photo-button";

/**
 * Emily Dumont's closing photo ribbon: one full-width row of identical square tiles, edge to
 * edge, no words — a last burst of photos before the closing block.
 */
export function Ribbon() {
  return (
    <section aria-label="More from the gallery" className="bg-ivory">
      <ul className="grid grid-cols-3 md:grid-cols-6">
        {RIBBON.map((photo) => (
          <li key={photo.src} data-testid="ribbon-tile">
            <PhotoButton photo={photo} label="Closing ribbon — square" reveal={false} className="w-full" frameClassName="aspect-square" />
          </li>
        ))}
      </ul>
    </section>
  );
}
