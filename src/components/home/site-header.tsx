import { Link } from "@tanstack/react-router";
import { ChevronDown, Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import logoDark from "@/assets/brand/blue-llama-logo-dark.png.asset.json";
import logoLight from "@/assets/brand/blue-llama-logo-light.png.asset.json";
import { cn } from "@/lib/utils";
import { MORE_ITEMS, NAV_ITEMS, PATHS } from "./site-links";
import { SocialIcons } from "./social-icons";

/** Jean's real logo, never retyped: white version over the hero and dark menus, dark version on ivory. */
function Wordmark({ light }: { light: boolean }) {
  const img = "block h-12 w-auto transition-opacity duration-[250ms] md:h-14";
  return (
    <Link to="/" aria-label="Blue Llama Events — home" className="relative block shrink-0">
      <img
        src={logoDark.url}
        alt=""
        width={900}
        height={449}
        className={cn(img, light ? "opacity-0" : "opacity-100")}
      />
      <img
        src={logoLight.url}
        alt=""
        width={900}
        height={448}
        className={cn(img, "absolute inset-0", light ? "logo-on-film opacity-100" : "opacity-0")}
      />
    </Link>
  );
}

/** Desktop nav row: exact items + More ▾ dropdown (hover, click or keyboard). */
function DesktopNav({ light, className }: { light: boolean; className?: string }) {
  const [moreOpen, setMoreOpen] = useState(false);
  const moreRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!moreOpen) return;
    const onDown = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) setMoreOpen(false);
    };
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMoreOpen(false);
    document.addEventListener("mousedown", onDown);
    window.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("mousedown", onDown);
      window.removeEventListener("keydown", onKey);
    };
  }, [moreOpen]);

  const tone = light ? "text-on-film text-ivory" : "text-ink";

  return (
    <nav aria-label="Main" className={cn("items-center gap-7 2xl:gap-9", className)}>
      {NAV_ITEMS.map((item) => (
        <a
          key={item.href}
          href={item.href}
          className={cn("link-gold type-nav whitespace-nowrap transition-colors duration-[250ms]", tone)}
        >
          {item.label}
        </a>
      ))}
      <div
        ref={moreRef}
        className="relative"
        onMouseEnter={() => setMoreOpen(true)}
        onMouseLeave={() => setMoreOpen(false)}
      >
        <button
          type="button"
          aria-expanded={moreOpen}
          aria-haspopup="true"
          onClick={() => setMoreOpen((v) => !v)}
          className={cn(
            "type-nav flex items-center gap-1 whitespace-nowrap pb-1 transition-colors duration-[250ms]",
            tone,
          )}
        >
          More
          <ChevronDown
            className={cn("size-3.5 transition-transform", moreOpen && "rotate-180")}
            aria-hidden="true"
          />
        </button>
        <div
          className={cn(
            "absolute right-0 top-full min-w-[216px] pt-3 transition-opacity duration-200",
            moreOpen ? "visible opacity-100" : "invisible opacity-0",
          )}
        >
          <ul className="border border-gold/60 bg-ivory py-3 shadow-[var(--shadow-polaroid)]">
            {MORE_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onFocus={() => setMoreOpen(true)}
                  className="type-nav block px-6 py-2 text-ink hover:text-llama"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </nav>
  );
}

/** `overFilm` is true on pages whose first screen is a film or photo; other pages start on the ivory bar. */
export function SiteHeader({ overFilm = true }: { overFilm?: boolean }) {
  const [scrolled, setSolid] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 80);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  const solid = scrolled || !overFilm;
  const light = !solid;

  return (
    <>
      <header
        data-testid="site-header"
        data-solid={solid ? "true" : "false"}
        className={cn(
          "fixed inset-x-0 top-0 z-40 border-b transition-[background-color,border-color] duration-[250ms]",
          solid ? "border-gold bg-ivory" : "border-transparent bg-transparent",
        )}
      >
        {/* Emily Dumont alignment: logo left; nav, social icons and the booking button on the right. */}
        <div className="mx-auto w-full max-w-[1504px] px-8">
          <div
            className={cn(
              "flex items-center gap-8 transition-[height] duration-[250ms]",
              scrolled ? "h-[68px] md:h-[76px]" : "h-20 md:h-24",
            )}
          >
            <Wordmark light={light} />

            <div data-testid="header-right" className="ml-auto flex items-center gap-2 sm:gap-3 xl:gap-6">
              <DesktopNav light={light} className="hidden xl:flex" />
              <SocialIcons
                only={["Instagram", "Facebook"]}
                className={cn("-mx-1 hidden transition-colors duration-[250ms] xl:flex", light ? "text-on-film text-ivory" : "text-ink")}
              />
              <a href={PATHS.bookOnline} className="btn btn-primary hidden min-h-10 px-6 py-3.5 2xl:inline-flex">
                Schedule a Consultation
              </a>
              <a href={PATHS.bookOnline} className="btn btn-primary min-h-10 px-5 py-3 2xl:hidden">
                Schedule
              </a>
              <button
                type="button"
                onClick={() => setMenuOpen(true)}
                aria-label="Open menu"
                aria-expanded={menuOpen}
                className={cn(
                  "flex size-11 items-center justify-center transition-colors duration-[250ms] xl:hidden",
                  light ? "text-on-film text-ivory" : "text-ink",
                )}
              >
                <Menu className="size-6" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Full-screen warm-dark menu (phones and tablets) */}
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        data-testid="mobile-menu"
        className={cn(
          "fixed inset-0 z-50 flex flex-col bg-ink transition-opacity duration-300 xl:hidden",
          menuOpen ? "visible opacity-100" : "invisible opacity-0",
        )}
      >
        <div className="flex h-20 items-center justify-between px-8 md:h-24">
          <Wordmark light />
          <button
            type="button"
            onClick={() => setMenuOpen(false)}
            aria-label="Close menu"
            className="flex size-11 items-center justify-center text-ivory"
          >
            <X className="size-7" aria-hidden="true" />
          </button>
        </div>
        <nav aria-label="Mobile" className="flex-1 overflow-y-auto px-8 pb-10 pt-6 md:px-12">
          <ul className="space-y-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-[32px] leading-[42px] text-ivory hover:italic"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <span className="mt-8 block h-px w-16 bg-gold" aria-hidden="true" />
          <ul className="mt-8 space-y-3">
            {MORE_ITEMS.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className="font-display text-[32px] leading-[42px] text-ivory hover:italic"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <SocialIcons className="-ml-2 mt-8 text-ivory" iconClassName="size-5" />
          <a href={PATHS.bookOnline} className="btn btn-light mt-8 w-full sm:w-auto">
            Schedule a Consultation
          </a>
        </nav>
      </div>
    </>
  );
}
