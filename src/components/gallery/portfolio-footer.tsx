import logo from "@/assets/brand/blue-llama-logo-light.png.asset.json";
import { PATHS } from "@/components/home/site-links";
import { PORTFOLIO_LINKS } from "./portfolio-header";
export function PortfolioClosing() {
  return <section className="portfolio-closing"><h2>Your day belongs in here too.</h2><a className="portfolio-button" href={PATHS.bookOnline}>Book a consultation</a></section>;
}
export function PortfolioFooter() {
  return <footer className="portfolio-footer"><div className="portfolio-container">
    <div className="portfolio-footer-grid"><div><img src={logo.url} alt="Blue Llama Events logo" width="900" height="448" /><p className="portfolio-footer-tagline">Make it memorable. Make it meaningful.</p><p>Event planning and design based in Indianapolis, Indiana, serving Indiana, Chicago, Cincinnati, Louisville — and anywhere you are.</p></div>
    <div><h3>Explore</h3><ul>{[...PORTFOLIO_LINKS, { label: "Contact", href: PATHS.bookOnline }].map(l => <li key={l.label}><a href={l.href}>{l.label}</a></li>)}</ul></div>
    <div><h3>Get in touch</h3><ul><li><a href="tel:3177744116">317-774-4116</a></li><li><a href="mailto:hello@bluellama.events">hello@bluellama.events</a></li><li><a href="https://www.instagram.com/bluellamaevents/">Instagram</a></li><li><a href="https://www.theknot.com/marketplace/blue-llama-events-indianapolis-in-1088936">The Knot — 43 five-star reviews</a></li></ul><a className="portfolio-button portfolio-button-outline" href={PATHS.bookOnline}>Book a consultation</a></div></div>
    <div className="portfolio-footer-bottom"><p>© {new Date().getFullYear()} Blue Llama Events</p><p>Woman-owned · One event per day</p></div>
  </div></footer>;
}
