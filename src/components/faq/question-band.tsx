import { LIVE_BOOKING_URL } from "@/components/home/site-links";
import { BOOK_LABEL } from "./content";

export function QuestionBand() {
  return <section data-testid="faq-s5" id="faq-band" aria-labelledby="still-label" className="bg-sand py-16 md:py-20">
    <div className="container-bl max-w-[784px] text-center">
      <div data-reveal>
        <h2 id="still-label" className="eyebrow">Still have a question?</h2>
        <p className="mx-auto mt-6 max-w-[680px] font-display text-[28px] leading-[1.25]">You can book a consultation through our website and meet us at our office located just off Monument Circle or we are happy to talk by phone too.</p>
        <p className="type-body mt-7">Send us an email at <a className="link-gold underline decoration-gold underline-offset-4" href="mailto:hello@bluellama.events">hello@bluellama.events</a></p>
        <a href={LIVE_BOOKING_URL} className="btn btn-primary mt-8">{BOOK_LABEL}</a>
      </div>
    </div>
  </section>;
}
