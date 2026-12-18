import logoDark from "@/assets/brand/blue-llama-logo-dark.png.asset.json";
import { PATHS } from "./site-links";
import { SocialIcons } from "./social-icons";

// Two sub-columns of seven. "Contact" opens the booking page: there is no separate contact page.
const LINKS = [
  { label: "Home", href: PATHS.home },
  { label: "Wedding Planning", href: PATHS.weddingPlanning },
  { label: "Corporate & Social", href: PATHS.corporateSocial },
  { label: "Our Team", href: PATHS.team },
  { label: "Gallery", href: PATHS.gallery },
  { label: "FAQ", href: PATHS.faq },
  { label: "Publications", href: PATHS.publications },
  { label: "Wedding Planner Indianapolis", href: PATHS.weddingPlannerIndy },
  { label: "Corporate Events & Private Parties", href: PATHS.corporateParties },
  { label: "Book Online", href: PATHS.bookOnline },
  { label: "Blog", href: PATHS.blog },
  { label: "Contact", href: PATHS.bookOnline },
  { label: "Privacy Policy", href: PATHS.privacy },
  { label: "Sitemap", href: PATHS.sitemap },
] as const;

const OFFICES = [
  {
    city: "Indianapolis",
    lines: ["111 Monument Circle, Suite 252", "Salesforce Tower", "Indianapolis, IN 46204"],
    phone: "317.774.4116",
    tel: "+13177744116",
  },
  {
    city: "Chicago",
    lines: ["100 S State Street", "Chicago, IL 60603"],
    phone: "463.271.5938",
    tel: "+14632715938",
  },
] as const;

const caps = "font-sans text-[11px] font-medium uppercase leading-[18px] tracking-[0.16em]";
const hover = "transition-opacity duration-[250ms] hover:opacity-60";
const hairline = "h-px w-full bg-gold";

/**
 * Shared footer (Alex Collier structure, Blue Llama skin): centred logo, statement, email and
 * socials; a gold hairline; Contact / Inquire / Navigate columns split by vertical hairlines;
 * a second hairline; centred legal bar. Phones stack the same order, centred.
 */
export function SiteFooter() {
  return (
    <footer data-testid="site-footer" className="bg-ivory text-ink">
      <div className="container-bl pb-8 pt-14 md:pt-16">
        <div className="flex flex-col items-center text-center">
          <img
            src={logoDark.url}
            alt="Blue Llama Events — Thoughtfully Curated Events"
            width={900}
            height={448}
            loading="lazy"
            className="h-24 w-auto md:h-28"
          />
          <p className="mt-8 max-w-[26ch] font-display text-[24px] leading-[32px] md:text-[28px] md:leading-[36px]">
            Planning weddings and events in Indianapolis and Chicago.
          </p>
          <a href="mailto:hello@bluellama.events" className={`${caps} ${hover} mt-6 break-all tracking-[0.22em]`}>
            hello@bluellama.events
          </a>
          <SocialIcons only={["Instagram", "Facebook"]} className="mt-4 gap-1" />
        </div>

        <div className={`${hairline} mt-8`} aria-hidden="true" />

        <div className="grid gap-12 py-12 text-center md:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)_minmax(0,1.5fr)] md:gap-0 md:py-10 md:text-left">
          <div className="md:pr-10">
            <h2 className="eyebrow">Contact</h2>
            <div className="mt-6 space-y-6">
              {OFFICES.map((o) => (
                <address key={o.city} className="not-italic">
                  <p className={caps}>{o.city}</p>
                  <p className="mt-2 font-sans text-[14px] leading-[24px]">
                    {o.lines.map((line) => (
                      <span key={line} className="block">
                        {line}
                      </span>
                    ))}
                  </p>
                  <a href={`tel:${o.tel}`} className={`${hover} font-sans text-[14px] leading-[24px]`}>
                    {o.phone}
                  </a>
                </address>
              ))}
            </div>
          </div>

          <div className="flex flex-col items-center justify-center text-center md:border-l md:border-gold md:px-10">
            <p className="font-display text-[26px] italic leading-[32px] md:text-[28px]">Tell us about your day.</p>
            <a href={PATHS.bookOnline} className="btn btn-primary mt-7">
              Inquire
            </a>
          </div>

          <nav aria-labelledby="footer-nav-title" className="md:border-l md:border-gold md:pl-10">
            <h2 id="footer-nav-title" className="eyebrow">
              Navigate the site
            </h2>
            <div className="mt-6 grid gap-y-3 sm:grid-cols-2 sm:gap-x-8">
              {[LINKS.slice(0, 7), LINKS.slice(7)].map((group, g) => (
                <ul key={g} className="space-y-3">
                  {group.map((l) => (
                    <li key={l.label}>
                      <a href={l.href} className={`${caps} ${hover} block`}>
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </nav>
        </div>

        <div className={hairline} aria-hidden="true" />

        <p className="mt-8 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-center font-sans text-[10px] font-medium uppercase leading-[18px] tracking-[0.2em]">
          <span className="w-full sm:w-auto">© 2026 Blue Llama Events</span>
          <span aria-hidden="true" className="hidden sm:inline">|</span>
          <a href={PATHS.privacy} className={`${hover} underline underline-offset-4`}>
            Privacy Policy
          </a>
          <span aria-hidden="true">|</span>
          <a href={PATHS.sitemap} className={`${hover} underline underline-offset-4`}>
            Sitemap
          </a>
        </p>
      </div>
    </footer>
  );
}
