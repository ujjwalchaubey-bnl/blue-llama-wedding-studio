# src/components/gallery

- Gallery photos render through `PhotoButton` and open the page's single `LightboxProvider` (`src/components/gallery`), whose list is `ALL_PHOTOS` in page order. Why: one tile and lightbox behaviour for every photo.
- Mosaic tiles are laid out as rows whose tiles grow by aspect ratio (equal heights, full width); add photos by adding rows in `content.ts`, never loose tiles. Why: every block must end on one clean edge.
