import { createFileRoute } from "@tanstack/react-router";
import { FaqHero } from "@/components/faq/faq-hero";
import { PlanningQuestions } from "@/components/faq/planning-questions";
import { PracticalQuestions } from "@/components/faq/practical-questions";
import { QuestionBand } from "@/components/faq/question-band";
import { SiteHeader } from "@/components/home/site-header";
import { SiteFooter } from "@/components/home/site-footer";
import { useScrollReveal } from "@/hooks/use-scroll-reveal";

const TITLE = "FAQ | Blue Llama Events";
const DESCRIPTION = "Take the stress out of event planning and let our team create a truly unique experience for you. With our expertise and attention to detail, we'll handle everything from start to finish, ensuring a seamless and unforgettable event. Trust us to bring your vision to life while you sit back and enjoy a stress-free planning process.";
export const Route = createFileRoute("/faq")({
  head: () => ({ meta: [{ title: TITLE }, { name: "description", content: DESCRIPTION }, { property: "og:title", content: TITLE }, { property: "og:description", content: DESCRIPTION }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary_large_image" }] }),
  component: FaqPage,
});
function FaqPage() {
  useScrollReveal();
  return <div className="wp-page faq-page"><SiteHeader overFilm={false} /><main><FaqHero /><PlanningQuestions /><PracticalQuestions /><QuestionBand /></main><SiteFooter showRecentWork={false} /></div>;
}
