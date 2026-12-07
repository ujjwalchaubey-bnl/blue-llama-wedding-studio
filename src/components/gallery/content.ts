// Gallery page. Jean's live /ourgallery has no words at all (photos only), so every line here is a
// draft awaiting her approval, and the featured-card names are prototype samples, not real events.
import type { Photo } from "@/components/home/photos";
import featuredCake from "@/assets/gallery/featured_cake.webp.asset.json";
import featuredCandlelit from "@/assets/gallery/featured_candlelit_table.webp.asset.json";
import featuredWindow from "@/assets/gallery/featured_window_couple.webp.asset.json";
import momentArches from "@/assets/gallery/moment_arches_couple.webp.asset.json";
import momentParasol from "@/assets/gallery/moment_parasol_couple.webp.asset.json";
import mosaicBalloons from "@/assets/gallery/mosaic_balloon_arch.webp.asset.json";
import mosaicBouquet from "@/assets/gallery/mosaic_bride_bouquet.webp.asset.json";
import mosaicBride from "@/assets/gallery/mosaic_bride_florals.webp.asset.json";
import mosaicDancing from "@/assets/gallery/mosaic_couple_dancing.webp.asset.json";
import mosaicForeheads from "@/assets/gallery/mosaic_couple_foreheads.webp.asset.json";
import mosaicLaughing from "@/assets/gallery/mosaic_couple_laughing.webp.asset.json";
import mosaicLlamas from "@/assets/gallery/mosaic_couple_llamas.webp.asset.json";
import mosaicSteps from "@/assets/gallery/mosaic_couple_steps.webp.asset.json";
import mosaicFloralTable from "@/assets/gallery/mosaic_floral_table.webp.asset.json";
import mosaicCeremony from "@/assets/gallery/mosaic_lawn_ceremony.webp.asset.json";
import mosaicLawnWalk from "@/assets/gallery/mosaic_lawn_walk.webp.asset.json";
import mosaicMandap from "@/assets/gallery/mosaic_mandap.webp.asset.json";
import mosaicMansion from "@/assets/gallery/mosaic_mansion_couple.webp.asset.json";
import mosaicMother from "@/assets/gallery/mosaic_mother_daughter.webp.asset.json";
import mosaicParasols from "@/assets/gallery/mosaic_parasols.webp.asset.json";
import mosaicPavilion from "@/assets/gallery/mosaic_pavilion.webp.asset.json";
import mosaicPetals from "@/assets/gallery/mosaic_petals_couple.webp.asset.json";
import mosaicPink from "@/assets/gallery/mosaic_reception_pink.webp.asset.json";
import mosaicSpeedway from "@/assets/gallery/mosaic_speedway_bride.webp.asset.json";
import mosaicReception from "@/assets/gallery/mosaic_reception_white.webp.asset.json";
import pairBouquet from "@/assets/gallery/pair_couple_bouquet.webp.asset.json";
import pairEmbrace from "@/assets/gallery/pair_couple_embrace.webp.asset.json";
import ribbonBaraat from "@/assets/gallery/ribbon_baraat_dance.webp.asset.json";
import ribbonCake from "@/assets/gallery/ribbon_cake_cutting.webp.asset.json";
import ribbonAttire from "@/assets/gallery/ribbon_couple_attire.webp.asset.json";
import ribbonParasol from "@/assets/gallery/ribbon_parasol_bw.webp.asset.json";
import ribbonStationery from "@/assets/gallery/ribbon_stationery.webp.asset.json";
import ribbonParty from "@/assets/gallery/ribbon_wedding_party.webp.asset.json";

const g = (src: string, alt: string, width: number, height: number): Photo => ({
  src,
  alt,
  width,
  height,
  source: "/ourgallery",
});

// Drafts (the live page has no heading or copy).
export const HERO_STATEMENT = "Imagine yours here";
export const TITLE = "Gallery";
export const HIGHLIGHTS_LABEL = "Gallery Highlights";
export const FEATURED_TITLE = "Featured Galleries";
export const STATEMENT = "Imagine yours here.";
export const BOOK_LABEL = "Book a Consultation";
export const VIEW_LABEL = "View the Gallery";

// S1 offset pair.
export const PAIR = {
  large: g(pairEmbrace.url, "Groom kissing the bride's cheek as she holds a red bouquet", 1800, 1200),
  small: g(pairBouquet.url, "Couple resting foreheads together, bride holding a bouquet", 1200, 1797),
} as const;

export type TileShape = "landscape" | "portrait" | "square";
export type Tile = { shape: TileShape; photo: Photo };
const t = (shape: TileShape, photo: Photo): Tile => ({ shape, photo });

// S2 mosaic: two screenful blocks in one tile system. Each row is a full-width line of tiles of
// equal height; the first block keeps a side column that starts under the opening portrait.
export const MOSAIC_FIRST: { rows: readonly (readonly Tile[])[]; side: readonly Tile[] } = {
  rows: [
    [
      t("landscape", g(mosaicReception.url, "Reception room with white florals and clear chairs", 1400, 935)),
      t("square", g(mosaicSteps.url, "Two brides embracing as guests cheer on the steps behind", 1000, 915)),
    ],
    [
      t("landscape", g(mosaicForeheads.url, "Couple in purple and gold wedding attire, foreheads touching", 1400, 933)),
      t("landscape", g(mosaicLawnWalk.url, "Bride and groom walking hand in hand across a lawn", 1400, 933)),
    ],
    [
      t("landscape", g(mosaicCeremony.url, "Ceremony chairs set on the lawn in front of a white mansion", 1400, 934)),
      t("square", g(mosaicLlamas.url, "Bride and groom standing between two llamas", 1400, 935)),
      t("portrait", g(mosaicDancing.url, "Couple dancing under blossom trees", 876, 1280)),
    ],
  ],
  side: [
    t("portrait", g(mosaicBride.url, "Bride smiling among pink, blue and yellow flowers", 895, 1248)),
    t("landscape", g(mosaicMansion.url, "Couple walking on the lawn in front of a stone mansion", 1400, 933)),
  ],
};

export const MOSAIC_SECOND: readonly (readonly Tile[])[] = [
  [
    t("landscape", g(mosaicBalloons.url, "Couple seated under a balloon arch in a vineyard", 1400, 932)),
    t("landscape", g(mosaicBouquet.url, "Bride holding a large bouquet beside a window", 1400, 933)),
    t("portrait", g(mosaicParasols.url, "Bride laughing with bridesmaids under paper parasols", 865, 1280)),
    t("square", g(mosaicLaughing.url, "Bride and groom laughing together", 1400, 931)),
  ],
  [
    t("landscape", g(mosaicPink.url, "Reception tables dressed in blush pink linens", 1400, 933)),
    t("portrait", g(mosaicPetals.url, "Couple in white and gold showered with petals", 436, 640)),
    t("landscape", g(mosaicMandap.url, "Wedding ceremony under floral arches in a glass hall", 640, 417)),
    t("portrait", g(mosaicFloralTable.url, "Long table with tall white floral arrangements", 486, 640)),
  ],
  [
    t("landscape", g(mosaicMother.url, "Flower girl and bride smiling at each other", 752, 498)),
    t("landscape", g(mosaicPavilion.url, "Open-air pavilion set with tables and greenery chandeliers", 1400, 933)),
    t("landscape", g(mosaicSpeedway.url, "Bride seated in front of the Indianapolis Motor Speedway pagoda", 750, 494)),
  ],
];

export const MOSAIC: readonly Tile[] = [...MOSAIC_FIRST.rows.flat(), ...MOSAIC_FIRST.side, ...MOSAIC_SECOND.flat()];

// S3 featured cards. PROTOTYPE SAMPLES ONLY: these three names are made up so the design can be
// judged; they are not Jean's clients. Jean's real event names replace them in the final build.
export const FEATURED: readonly { id: string; caption: string; photo: Photo }[] = [
  { id: "featured-1", caption: "Olivia & Ethan", photo: g(featuredWindow.url, "Couple embracing in front of tall arched windows, black and white", 1200, 1801) },
  { id: "featured-2", caption: "Priya & Daniel", photo: g(featuredCake.url, "White tiered wedding cake on a gold stand in a reception room", 1200, 1798) },
  { id: "featured-3", caption: "Grace & Samuel", photo: g(featuredCandlelit.url, "Candlelit table with white roses and a table number", 1200, 1800) },
];

// S4: tall portrait, and the smaller photo under the button.
export const MOMENT = g(momentParasol.url, "Couple smiling at each other under a paper parasol", 886, 1280);
export const MOMENT_SMALL = g(momentArches.url, "Couple walking hand in hand past white arches", 1400, 933);

// S5 closing ribbon: six identical squares.
export const RIBBON: readonly Photo[] = [
  g(ribbonParty.url, "Wedding party crowding around the couple, laughing", 1000, 655),
  g(ribbonStationery.url, "Wedding invitations laid out with orange flowers", 1000, 667),
  g(ribbonAttire.url, "Couple in traditional attire with coral beads, laughing", 786, 525),
  g(ribbonCake.url, "Couple cutting their wedding cake on a chequered dance floor", 1000, 667),
  g(ribbonBaraat.url, "Guests dancing with drummers at an outdoor baraat", 1000, 666),
  g(ribbonParasol.url, "Bride holding a paper parasol with guests, black and white", 1000, 667),
];

// Every photo on the page, in page order: the lightbox walks through this list.
export const ALL_PHOTOS: readonly Photo[] = [
  PAIR.large,
  PAIR.small,
  ...MOSAIC.map((tile) => tile.photo),
  ...FEATURED.map((f) => f.photo),
  MOMENT,
  MOMENT_SMALL,
  ...RIBBON,
];
