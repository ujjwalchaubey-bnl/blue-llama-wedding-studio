import { useState } from "react";
import { Menu, X } from "lucide-react";
import monogram from "@/assets/portfolio/gallery_monogram.png.asset.json";
import { PATHS } from "@/components/home/site-links";
export const PORTFOLIO_LINKS = [
  { label: "Weddings", href: PATHS.weddingPlanning },
  { label: "Corporate", href: PATHS.corporateSocial },
  { label: "Gallery", href: PATHS.gallery },
  { label: "About", href: PATHS.team },
  { label: "Press", href: PATHS.publications },
  { label: "FAQ", href: PATHS.faq },
];
export function PortfolioHeader() {
  const [open, setOpen] = useState(false);
  return <header className="portfolio-header">
    <div className="portfolio-container portfolio-header-row">
      <a href="/" className="portfolio-brand" aria-label="Blue Llama Events — home"><img src={monogram.url} alt="" width="120" height="120" /><span><strong>Blue Llama</strong><small>Thoughtfully curated events</small></span></a>
      <nav aria-label="Main" className="portfolio-nav">{PORTFOLIO_LINKS.map(l => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>
      <a className="portfolio-button portfolio-start" href={PATHS.bookOnline}>Start planning</a>
      <button type="button" className="portfolio-menu-toggle" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X size={20} /> : <Menu size={20} />}</button>
    </div>
    {open && <nav aria-label="Mobile main" className="portfolio-mobile-nav">{[...PORTFOLIO_LINKS, { label: "Contact", href: PATHS.bookOnline }].map(l => <a key={l.label} href={l.href}>{l.label}</a>)}</nav>}
  </header>;
}
