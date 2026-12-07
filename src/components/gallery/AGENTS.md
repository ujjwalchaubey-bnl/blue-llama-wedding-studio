# src/components/gallery

- Legacy gallery photos render through `PhotoButton` and open the page's single `LightboxProvider` (`src/components/gallery`), whose list is `ALL_PHOTOS` in page order. Why: one tile and lightbox behaviour for every photo.
- The approved gallery uses responsive CSS columns with original photo ratios and one shared PortfolioGrid tile. Why: matches the client’s demo masonry layout without crops.
