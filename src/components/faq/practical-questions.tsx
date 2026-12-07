import { AccordionGroup } from "./accordion-group";

export function PracticalQuestions() {
  return <section data-testid="faq-s4" aria-labelledby="practical-title" className="faq-practical bg-ivory">
    <div className="container-bl grid gap-12 lg:grid-cols-[.9fr_1.1fr] lg:gap-20">
      <h2 id="practical-title" data-reveal className="font-display text-[48px] uppercase leading-[.95] md:text-[64px] lg:text-[72px]">The<br />practical<br />questions</h2>
      <div data-reveal><AccordionGroup start={5} /></div>
    </div>
  </section>;
}
