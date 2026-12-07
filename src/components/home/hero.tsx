import type { CSSProperties } from "react";
import logoLight from "@/assets/brand/blue-llama-logo-light.png.asset.json";
import { HERO_FILM } from "./photos";
import { PATHS } from "./site-links";

const rise = (ms: number) => ({ "--rise-delay": `${ms}ms` }) as CSSProperties;

/**
 * Jean's homepage film as one muted, looping <video>. Its 12s zoom (heroZoom, scale 1 → 1.06,
 * ease-out) is a CSS animation on this element; visitors who reduce motion get no zoom.
 */
function HeroFilm() {
  return (
    <video
      src={HERO_FILM.src}
      poster={HERO_FILM.poster}
      autoPlay
      muted
      loop
      playsInline
      preload="auto"
      onLoadedMetadata={(event) => {
        event.currentTarget.currentTime = HERO_FILM.startTime;
      }}
      onTimeUpdate={(event) => {
        if (event.currentTarget.currentTime < HERO_FILM.startTime) {
          event.currentTarget.currentTime = HERO_FILM.startTime;
        }
      }}
      aria-hidden="true"
      data-testid="hero-video"
      className="size-full object-cover"
    />
  );
}

export function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative isolate flex h-svh min-h-[680px] flex-col overflow-hidden bg-ink md:min-h-[760px]"
    >
      {/* Full-bleed film inside an overflow-hidden frame; the video itself fades up and zooms. */}
      <div className="hero-frame absolute inset-0 -z-10 overflow-hidden bg-ink">
        <div className="hero-media absolute inset-0" data-testid="hero-media">
          <HeroFilm />
        </div>
        {/* One even dark veil over the whole film so the headline reads on every frame */}
        <div className="absolute inset-0 bg-(color:--hero-veil)" data-testid="hero-veil" />
      </div>

      <div className="container-bl flex flex-1 flex-col justify-center pb-16 pt-28 md:pt-32">
        <div className="mx-auto max-w-[1000px] text-center">
          {/* Jean's real logo, large, in place of a typed brand name */}
          <img
            src={logoLight.url}
            alt="Blue Llama Events — Thoughtfully Curated Events"
            width={900}
            height={448}
            data-testid="hero-logo"
            className="hero-rise logo-on-film mx-auto h-28 w-auto md:h-40 xl:h-44"
            style={rise(450)}
          />
          <h1 id="hero-title" className="hero-rise text-on-film type-h1 mt-8 text-ivory md:mt-10" style={rise(600)}>
            Indianapolis &amp; <span className="italic text-ivory">Chicago</span> Wedding &amp; Event
            Planner
          </h1>
          <p
            className="hero-rise text-on-film type-body mx-auto mt-6 max-w-[560px] text-ivory"
            style={rise(750)}
          >
            Close your eyes. Picture the room, the music, the faces you love. We&rsquo;ll help you build
            it.
          </p>
          <div className="hero-rise mt-10" style={rise(900)}>
            <a href={PATHS.bookOnline} className="btn btn-light">
              Schedule a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
