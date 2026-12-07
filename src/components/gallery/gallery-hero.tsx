import { HERO_STATEMENT, PAIR, TITLE } from "./content";
import { PhotoButton } from "./photo-button";

/**
 * Aubrey & Brandon portfolio top: one tight centred heading group (large serif title, italic
 * statement), then the photos begin as one composition — a large landscape from the container's
 * left edge and a portrait close beside it, set lower. The portrait drops 56px past the section
 * into the mosaic below.
 */
export function GalleryHero() {
  return (
    <section aria-labelledby="gallery-title" className="relative z-10 bg-ivory pt-[100px] xl:pt-[112px]">
      <div className="container-bl">
        <div className="team-card-rise text-center">
          <h1 id="gallery-title" className="type-gallery-title text-ink">
            {TITLE}
          </h1>
          <p data-testid="gallery-statement" className="mt-1 font-display text-[26px] italic leading-[1.2] text-ink md:text-[32px] xl:text-[36px]">
            {HERO_STATEMENT}
          </p>
        </div>
        <div data-testid="gallery-pair" className="mt-6 flex flex-col md:mt-8 md:flex-row md:items-start md:justify-between">
          <PhotoButton
            photo={PAIR.large}
            label="Gallery opening — large landscape"
            eager
            reveal={false}
            className="settle-on-load w-full md:w-[66%]"
            frameClassName="aspect-[3/2]"
          />
          <PhotoButton
            photo={PAIR.small}
            label="Gallery opening — portrait, set lower"
            eager
            reveal={false}
            position="50% 30%"
            className="settle-on-load -mb-14 ml-auto mt-4 w-[56%] md:ml-0 md:mt-[15%] md:w-[30%]"
            frameClassName="aspect-[4/5]"
          />
        </div>
      </div>
    </section>
  );
}
