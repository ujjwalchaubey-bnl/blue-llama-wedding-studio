import { PHOTOS } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";

export function PhotoBreak() {
  return <section data-testid="faq-s3" aria-label="Wedding photographs" className="faq-photo-break relative z-10 bg-sand">
    <div className="container-bl relative h-full">
      <div className="faq-break-left relative"><Placeholder photo={PHOTOS.galleryCouple} label="Wedding portrait" className="h-full" /><span aria-hidden="true" className="absolute -right-16 bottom-16 h-px w-16 bg-ink/40" /></div>
      <div className="faq-break-right relative"><Placeholder photo={PHOTOS.specialDetail} label="Reception flowers" className="h-full" /><span aria-hidden="true" className="absolute -left-16 top-16 h-px w-16 bg-ink/40" /></div>
    </div>
  </section>;
}
