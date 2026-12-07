import { MOSAIC_FIRST, MOSAIC_SECOND, type Tile } from "./content";
import { PhotoButton } from "./photo-button";

// One tile system: the shape only sets the ratio (3:2, 3:4, 1:1); frame, gap, hover and lightbox
// are the same for every photo. In a row a tile's width grows with its ratio, so every tile in
// the row comes out the same height and the row fills the width exactly.
const SHAPES = {
  landscape: { row: "col-span-2 md:flex-[1.5_1_0%]", phone: "col-span-2", ratio: "aspect-[3/2]" },
  portrait: { row: "md:flex-[0.75_1_0%]", phone: "", ratio: "aspect-[4/5] md:aspect-[3/4]" },
  square: { row: "md:flex-[1_1_0%]", phone: "", ratio: "aspect-[4/5] md:aspect-square" },
} as const;

const FRAME = "border-4 border-ivory";
const GRID = "container-bl grid grid-flow-dense grid-cols-2 gap-4";

function Row({ tiles, start }: { tiles: readonly Tile[]; start: number }) {
  return (
    <div className="contents md:flex md:gap-6">
      {tiles.map((tile, i) => (
        <div key={tile.photo.src} role="listitem" data-testid="mosaic-tile" className={`md:min-w-0 ${SHAPES[tile.shape].row}`}>
          <PhotoButton
            photo={tile.photo}
            label={`Gallery tile — ${tile.shape}`}
            delay={((start + i) % 4) * 80}
            className="w-full"
            frameClassName={`${SHAPES[tile.shape].ratio} ${FRAME}`}
          />
        </div>
      ))}
    </div>
  );
}

/**
 * Jean's own collage, made into one system: Warm Sand ground, 24px gaps, mixed 3:2 / 3:4 / 1:1
 * tiles in thin cream frames, composed as full-width rows so each block ends on one clean edge.
 * Two screenful blocks; the first keeps a side column that starts 24px under the opening portrait
 * (which drops 56px into this section), and its last tile fills down to the block's bottom edge.
 */
export function Mosaic() {
  const side = MOSAIC_FIRST.side;
  return (
    <>
      <section aria-label="Gallery photos" data-testid="mosaic-block" className="bg-sand pb-2 pt-20 md:pb-3 md:pt-8">
        <div role="list" className={`${GRID} md:grid-cols-12 md:gap-6`}>
          <div className="contents md:col-span-8 md:flex md:flex-col md:gap-6">
            {MOSAIC_FIRST.rows.map((row, r) => (
              <Row key={r} tiles={row} start={r} />
            ))}
          </div>
          <div className="contents md:col-span-4 md:mt-12 md:flex md:flex-col md:gap-6">
            {side.map((tile, i) => {
              const fill = i === side.length - 1;
              return (
                <div
                  key={tile.photo.src}
                  role="listitem"
                  data-testid="mosaic-tile"
                  className={`${SHAPES[tile.shape].phone} ${fill ? "md:relative md:min-h-0 md:flex-1" : ""}`}
                >
                  <PhotoButton
                    photo={tile.photo}
                    label={`Gallery tile — ${tile.shape}`}
                    delay={160}
                    className={`w-full ${fill ? "md:absolute md:inset-0 md:h-full" : ""}`}
                    frameClassName={`${fill ? "aspect-[3/2] md:aspect-auto" : SHAPES[tile.shape].ratio} ${FRAME}`}
                  />
                </div>
              );
            })}
          </div>
        </div>
      </section>
      <section aria-label="More gallery photos" data-testid="mosaic-block" className="bg-sand pb-14 pt-2 md:pt-3 lg:pb-16">
        <div role="list" className={`${GRID} md:flex md:flex-col md:gap-6`}>
          {MOSAIC_SECOND.map((row, r) => (
            <Row key={r} tiles={row} start={r} />
          ))}
        </div>
      </section>
    </>
  );
}
