import { Placeholder } from "@/components/home/placeholder";
import { PHOTOS } from "@/components/home/photos";
import { FAQ_PARTY } from "./photos";
import { AccordionGroup } from "./accordion-group";

export function PlanningQuestions() {
  return <section data-testid="faq-s2" aria-labelledby="planning-label" className="faq-planning relative bg-ivory">
    <div className="container-bl relative">
      <Placeholder photo={FAQ_PARTY} label="Indianapolis wedding party" className="faq-hero-main" eager reveal={false} imgClassName="new-photo-load" />
      <Placeholder photo={PHOTOS.galleryReception} label="Wedding reception" ratio="3 / 2" className="faq-hero-left" />
      <div data-reveal className="mx-auto max-w-[720px]">
        <h2 id="planning-label" className="eyebrow mb-8 text-center">The planning questions</h2>
        <AccordionGroup start={0} />
      </div>
    </div>
  </section>;
}
