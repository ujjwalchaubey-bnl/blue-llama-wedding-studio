import { AccordionGroup } from "./accordion-group";

export function PracticalQuestions() {
  return <section data-testid="faq-s4" aria-labelledby="practical-title" className="faq-practical bg-ivory">
    <div className="container-bl max-w-[784px]">
      <h2 id="practical-title" data-reveal className="eyebrow mb-8 text-center">The practical questions</h2>
      <div data-reveal><AccordionGroup start={5} /></div>
    </div>
  </section>;
}
