import { useEffect, useState } from "react";
import { PATHS } from "@/components/home/site-links";
import { BOOK_LABEL } from "./content";

export function StickyConsultation() {
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const update = () => {
      const hero = document.getElementById("faq-hero");
      const band = document.getElementById("faq-band");
      setShown(Boolean(hero && band && hero.getBoundingClientRect().bottom <= 90 && band.getBoundingClientRect().bottom > 90));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => { window.removeEventListener("scroll", update); window.removeEventListener("resize", update); };
  }, []);
  return <a href={PATHS.bookOnline} data-testid="faq-sticky" aria-hidden={!shown} tabIndex={shown ? 0 : -1} className={`faq-sticky btn btn-primary fixed bottom-4 right-4 z-40 rounded-full px-5 transition-[opacity,transform] duration-250 ${shown ? "opacity-100" : "pointer-events-none translate-y-3 opacity-0"}`}>{BOOK_LABEL}</a>;
}
