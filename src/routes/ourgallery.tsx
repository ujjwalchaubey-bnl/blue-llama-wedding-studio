import { createFileRoute } from "@tanstack/react-router";
import { LightboxProvider } from "@/components/gallery/lightbox";
import { FILTERS, filterPortfolio } from "@/components/gallery/portfolio-content";
import { PortfolioGrid } from "@/components/gallery/portfolio-grid";
import { SiteFooter } from "@/components/home/site-footer";
import { SiteHeader } from "@/components/home/site-header";
const TITLE = "Explore the Captivating World of Blue Llama Events in Our Gallery";
const DESCRIPTION = "Immerse yourself in the captivating world of Blue Llama Events through our stunning gallery. Discover extraordinary moments captured at our unforgettable events. Get inspired and envision your next remarkable occasion with Blue Llama Events.";
export const Route = createFileRoute("/ourgallery")({
  validateSearch: (s: Record<string, unknown>): { category?: string } => typeof s["category"] === "string" ? { category: s["category"] } : {},
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }], links: [{ rel: "stylesheet", href: "https://fonts.googleapis.com/css2?family=Inter+Tight:wght@400;500;600&display=swap" }] }),
  component: GalleryPage,
});
function GalleryPage() {
  const search = Route.useSearch();
  const navigate = Route.useNavigate();
  const category = FILTERS.find(f => f === search.category) ?? "Everything";
  const photos = filterPortfolio(category);
  return (
    <>
      <SiteHeader overFilm={false} />
      <div className="portfolio-page">
        <LightboxProvider key={category} photos={photos}>
          <main>
            <section className="portfolio-intro"><div className="portfolio-container"><p className="portfolio-eyebrow"><span />{"\n"}</p><h1>Every celebration we have been trusted with.</h1></div></section>
            <section className="portfolio-container portfolio-collection"><div role="group" aria-label="Photograph categories" className="portfolio-filters">{FILTERS.map(f => <button key={f} type="button" aria-pressed={f === category} onClick={() => navigate({ to: ".", search: f === "Everything" ? {} : { category: f }, replace: true, resetScroll: false })}>{f}</button>)}</div><PortfolioGrid photos={photos} /></section>
          </main>
        </LightboxProvider>
      </div>
      <SiteFooter />
    </>
  );
}
