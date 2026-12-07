import { AccordionGroup } from "./accordion-group";

export function PlanningQuestions() {
  return <section data-testid="faq-s2" aria-labelledby="planning-label" className="faq-planning relative bg-ivory">
    <div className="container-bl relative">
      <div data-reveal className="mx-auto max-w-[720px]">
        <h2 id="planning-label" className="eyebrow mb-8 text-center">The planning questions</h2>
        <AccordionGroup start={0} />
      </div>
    </div>
  </section>;
}
