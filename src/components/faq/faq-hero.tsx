import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { PATHS } from "@/components/home/site-links";
import { BOOK_LABEL } from "./content";

export function FaqHero() {
  return <section data-testid="faq-s1" id="faq-hero" aria-labelledby="faq-title" className="faq-hero relative bg-ivory pt-36 md:pt-44">
    <div className="container-bl relative">
      <div className="relative z-10 max-w-[800px]">
        <p className="eyebrow hero-rise">Questions you might be wondering about</p>
        <h1 id="faq-title" className="hero-rise faq-title mt-5 font-display">FAQ</h1>
        <div className="hero-rise ml-3 mt-5 max-w-[430px] border-l border-ink/45 py-7 pl-8 md:ml-10 md:pl-12">
          <p className="type-body">We always do free initial consultations.</p>
          <a href={PATHS.bookOnline} className="btn btn-primary mt-8">{BOOK_LABEL}</a>
        </div>
      </div>
      <div className="faq-satellite border border-ink/30 bg-ivory p-2">
        <Placeholder photo={PHOTOS.specialPortrait} label="Gallery portrait" ratio="3 / 4" reveal={false} imgClassName="new-photo-load" eager />
      </div>
    </div>
  </section>;
}
