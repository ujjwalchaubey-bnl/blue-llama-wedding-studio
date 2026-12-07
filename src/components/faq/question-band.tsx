import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { BOOK_LABEL } from "./content";

export function QuestionBand() {
  return <section data-testid="faq-s5" id="faq-band" aria-labelledby="still-label" className="bg-sand py-16 md:py-20">
    <div className="container-bl grid items-center gap-12 md:grid-cols-[1.4fr_.6fr] md:gap-24">
      <div data-reveal>
        <h2 id="still-label" className="eyebrow">Still have a question?</h2>
        <p className="mt-6 max-w-[680px] font-display text-[28px] leading-[1.25]">You can book a consultation through our website and meet us at our office located just off Monument Circle or we are happy to talk by phone too.</p>
        <p className="type-body mt-7">Send us an email at <a className="link-gold underline decoration-gold underline-offset-4" href="mailto:hello@bluellama.events">hello@bluellama.events</a></p>
        <a href={PATHS.bookOnline} className="btn btn-primary mt-8">{BOOK_LABEL}</a>
      </div>
      <div className="mx-auto w-full max-w-[250px] border border-ink/30 bg-ivory p-2"><Placeholder photo={PHOTOS.galleryDetail} label="Wedding detail" ratio="3 / 4" /></div>
    </div>
  </section>;
}
