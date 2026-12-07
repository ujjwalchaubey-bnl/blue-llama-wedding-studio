import logoLight from "@/assets/brand/blue-llama-logo-light.png.asset.json";
import { Marquee } from "./marquee";
import { PHOTOS } from "./photos";
import { Placeholder } from "./placeholder";
import { PATHS } from "./site-links";
import { SocialIcons } from "./social-icons";

const LINKS = [
  { label: "Home", href: PATHS.home },
  { label: "Wedding Planning", href: PATHS.weddingPlanning },
  { label: "Corporate & Social Event Planning", href: PATHS.corporateSocial },
  { label: "Wedding Planner Indianapolis", href: PATHS.weddingPlannerIndy },
  { label: "Corporate Events & Private Parties", href: PATHS.corporateParties },
  { label: "Our Team", href: PATHS.team },
  { label: "Gallery", href: PATHS.gallery },
  { label: "FAQ", href: PATHS.faq },
  { label: "Publications", href: PATHS.publications },
  { label: "Book Online", href: PATHS.bookOnline },
  { label: "Blog", href: PATHS.blog },
  { label: "Privacy Policy", href: PATHS.privacy },
  { label: "Sitemap", href: PATHS.sitemap },
];

// Recent work row (Emily Dumont footer): six square photos from Jean's gallery.
const RECENT = [
  { photo: PHOTOS.specialPortrait, bw: false, position: "50% 25%" },
  { photo: PHOTOS.specialDetail, bw: false, position: "50% 50%" },
  { photo: PHOTOS.galleryCouple, bw: true, position: "50% 40%" },
  { photo: PHOTOS.specialCeremony, bw: false, position: "50% 45%" },
  { photo: PHOTOS.closingPortrait, bw: false, position: "50% 40%" },
  { photo: PHOTOS.love3, bw: false, position: "50% 50%" },
] as const;

const small = "font-sans text-[13px] leading-[24px] text-ivory";
const linkCls = `link-gold ${small} hover:text-ivory`;

export function SiteFooter({ showRecentWork = true }: { showRecentWork?: boolean }) {
  return (
    <>
      {/* Repeating-name band (Alison Mae): same dark as the footer, so band + footer read as one block */}
      <div className="bg-ink pb-10 pt-14 md:pt-20">
        <Marquee label="Blue Llama Events" duration={40}>
          {[0, 1].map((k) => (
            <span
              key={k}
              className="whitespace-nowrap pr-[0.4em] font-display text-[9vw] uppercase leading-[1.1] text-ivory"
            >
              Blue Llama Events
            </span>
          ))}
        </Marquee>
        <div className="mt-8 h-px w-full bg-ivory/25 md:mt-12" aria-hidden="true" />
      </div>

      {/* Footer (Emily Dumont): big mark left; booking link, socials and a serif line right; */}
      {/* details; copyright between two rules; recent-work photos along the bottom. */}
      <footer className="bg-ink pt-10 text-ivory md:pt-14">
        <div className="container-bl">
          <div className="flex flex-col gap-10 md:flex-row md:items-start md:justify-between">
            <img
              src={logoLight.url}
              alt="Blue Llama Events — Thoughtfully Curated Events"
              width={900}
              height={448}
              loading="lazy"
              className="h-28 w-auto self-start md:h-40"
            />
            <div className="md:max-w-[520px] md:text-right">
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 md:justify-end">
                <a href={PATHS.bookOnline} className="link-rule text-ivory">
                  Schedule a Consultation
                </a>
                <SocialIcons className="-mx-2 text-ivory" />
              </div>
              <p className="mt-8 font-display text-[24px] font-light leading-[32px] text-ivory md:text-[28px] md:leading-[36px]">
                Planning weddings and events in <span className="italic">Indianapolis and Chicago.</span>
              </p>
            </div>
          </div>

          <div className="mt-14 grid gap-10 sm:grid-cols-2 md:mt-20 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_minmax(0,1fr)_minmax(0,2fr)]">
            <address className="not-italic">
              <p className="eyebrow text-ivory">Indianapolis</p>
              <p className={`${small} mt-4`}>
                111 Monument Circle Suite 252
                <br />
                Salesforce Tower
              </p>
              <a href="tel:+13177744116" className={linkCls}>
                317.774.4116
              </a>
            </address>
            <address className="not-italic">
              <p className="eyebrow text-ivory">Chicago</p>
              <p className={`${small} mt-4`}>100 S State Street</p>
              <a href="tel:+14632715938" className={linkCls}>
                463.271.5938
              </a>
            </address>
            <div>
              <p className="eyebrow text-ivory">Email</p>
              <a href="mailto:hello@bluellama.events" className={`${linkCls} mt-4`}>
                hello@bluellama.events
              </a>
            </div>
            <nav aria-label="Footer">
              <ul className="gap-x-8 sm:columns-2 [&>li]:break-inside-avoid">
                {LINKS.map((l) => (
                  <li key={l.label}>
                    <a href={l.href} className={linkCls}>
                      {l.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          </div>
        </div>

        {/* Copyright sits between two rules that run to the screen edges */}
        <div className="mt-14 flex items-center gap-6 md:mt-20 md:gap-16">
          <span className="h-px flex-1 bg-ivory/60" aria-hidden="true" />
          <p className="font-display text-[16px] italic text-ivory">© 2026 Blue Llama Events.</p>
          <span className="h-px flex-1 bg-ivory/60" aria-hidden="true" />
        </div>

        {showRecentWork && <ul aria-label="Recent work" className="mt-10 grid grid-cols-3 gap-2 md:mt-14 md:grid-cols-6 md:gap-5">
          {RECENT.map((r, i) => (
            <li key={r.photo.src}>
              <a href={PATHS.gallery} aria-label={`Recent work ${i + 1}: ${r.photo.alt}`} className="block">
                <Placeholder
                  label={`Recent work ${i + 1} — 1:1`}
                  photo={r.photo}
                  bw={r.bw}
                  position={r.position}
                  ratio="1 / 1"
                  reveal={false}
                />
              </a>
            </li>
          ))}
        </ul>}
        <div className="h-10 md:h-14" aria-hidden="true" />
      </footer>
    </>
  );
}
