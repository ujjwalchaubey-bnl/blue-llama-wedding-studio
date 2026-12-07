import { createFileRoute } from "@tanstack/react-router";
import { ClosingCta } from "@/components/home/closing-cta";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
import { ALL_PHOTOS } from "@/components/gallery/content";
import { Featured } from "@/components/gallery/featured";
import { GalleryHero } from "@/components/gallery/gallery-hero";
import { LightboxProvider } from "@/components/gallery/lightbox";
import { Moment } from "@/components/gallery/moment";
import { Mosaic } from "@/components/gallery/mosaic";
import { Ribbon } from "@/components/gallery/ribbon";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

// Title and description are the live page's own, so search results stay the same.
const TITLE = "Explore the Captivating World of Blue Llama Events in Our Gallery";
const DESCRIPTION =
  "Immerse yourself in the captivating world of Blue Llama Events through our stunning gallery. Discover extraordinary moments captured at our unforgettable events. Get inspired and envision your next remarkable occasion with Blue Llama Events.";

// Same address as Jean's live page.
export const Route = createFileRoute("/ourgallery")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: GalleryPage,
});

function GalleryPage() {
  useScrollReveal();
  return (
    <div className="wp-page">
      <SiteHeader overFilm={false} />
      <LightboxProvider photos={ALL_PHOTOS}>
        <main>
          <GalleryHero />
          <Mosaic />
          <Featured />
          <Moment />
          <Ribbon />
          <ClosingCta />
        </main>
      </LightboxProvider>
      <SiteFooter />
    </div>
  );
}
