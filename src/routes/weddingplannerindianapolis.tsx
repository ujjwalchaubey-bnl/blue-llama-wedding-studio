import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { createFileRoute } from "@tanstack/react-router";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { ClosingCta } from "@/components/home/closing-cta";
import { IndianapolisHero } from "@/components/indianapolis/hero";
import { IndianapolisPlanning } from "@/components/indianapolis/planning";
import { IndianapolisCoordination } from "@/components/indianapolis/coordination";
import { Cultures } from "@/components/indianapolis/cultures";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";
const TITLE = "Wedding Planner Indianapolis | Blue Llama Events";
const DESCRIPTION = "Wedding Planning Indianapolis | Blue Llama Events - Your Trusted Indianapolis Wedding Planner. Our expert team specializes in creating unforgettable experiences for your special occasions. From weddings to corporate events, we handle every detail with precision and creativity. Contact us today for a personalized consultation. We are your premier Indianapolis Wedding Planner!";
export const Route = createFileRoute("/weddingplannerindianapolis")({ head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }), component: IndianapolisPage });
function IndianapolisPage() {
  useScrollReveal();
  return <div className="wp-page indianapolis-page"><SiteHeader overFilm={false} /><main><IndianapolisHero /><IndianapolisPlanning /><IndianapolisCoordination /><Cultures /><ClosingCta bookingHref={LIVE_BOOKING_URL} /></main><SiteFooter /></div>;
}