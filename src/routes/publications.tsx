import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { ClosingCta } from "@/components/home/closing-cta";
import { PublicationsHero } from "@/components/publications/hero";
import { PressStrip } from "@/components/publications/press-strip";
import { PublicationFeatures } from "@/components/publications/features";
import { Spotlight } from "@/components/publications/spotlight";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
const TITLE = "Publications | Blue Llama Events";
const DESCRIPTION = "At Blue Llama , our clients' satisfaction is our top priority. We are immensely grateful for the opportunity to create breathtaking event memories. With our expert team and attention to detail, we go above and beyond to ensure every moment is captured in stunning perfection. Trust us to bring your vision to life and make your event truly unforgettable.";
export const Route = createFileRoute("/publications")({ head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: PublicationsPage });
function PublicationsPage() {
  useScrollReveal();
  return <div className="wp-page publications-page"><SiteHeader overFilm={false} /><main><PublicationsHero /><PressStrip /><PublicationFeatures /><Spotlight /><ClosingCta bookingHref={LIVE_BOOKING_URL} /></main><SiteFooter /></div>;
}