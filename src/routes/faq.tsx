import { createFileRoute } from "@tanstack/react-router";
import { FaqHero } from "@/components/faq/faq-hero";
import { PlanningQuestions } from "@/components/faq/planning-questions";
import { PhotoBreak } from "@/components/faq/photo-break";
import { PracticalQuestions } from "@/components/faq/practical-questions";
import { QuestionBand } from "@/components/faq/question-band";
import { StickyConsultation } from "@/components/faq/sticky-consultation";
import { ClosingCta } from "@/components/home/closing-cta";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const TITLE = "FAQ | Blue Llama Events";
const DESCRIPTION = "Questions about Blue Llama Events, wedding and event planning, coordination, and free initial consultations.";
export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: FaqPage,
});
function FaqPage() {
  useScrollReveal();
  return <div className="wp-page faq-page"><SiteHeader overFilm={false} /><main><FaqHero /><PlanningQuestions /><PhotoBreak /><PracticalQuestions /><QuestionBand /><div data-testid="faq-s6"><ClosingCta /></div></main><StickyConsultation /><SiteFooter /></div>;
}
