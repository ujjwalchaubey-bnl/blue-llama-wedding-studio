import { useEffect } from "react";

/**
 * Page-level scroll reveal: every [data-reveal] element fades up once when it enters the viewport.
 * Content stays visible until this runs, so nothing is hidden without JavaScript.
 */
export function useScrollReveal() {
  useEffect(() => {
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const items = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    if (reduce || !("IntersectionObserver" in window)) {
      items.forEach((el) => el.setAttribute("data-shown", ""));
      return;
    }
    // Elements already on screen show immediately so there is no flash.
    const vh = window.innerHeight;
    items.forEach((el) => {
      const r = el.getBoundingClientRect();
      if (r.top < vh && r.bottom > 0) el.setAttribute("data-shown", "");
    });
    root.classList.add("reveal-ready");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.setAttribute("data-shown", "");
            io.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.1 },
    );
    items.forEach((el) => {
      if (!el.hasAttribute("data-shown")) io.observe(el);
    });
    // A fast flick can jump an element past the viewport between frames, so the observer never
    // sees it intersect. Anything already scrolled above the fold is shown on the next frame.
    let raf = 0;
    const sweep = () => {
      raf = 0;
      items.forEach((el) => {
        if (!el.hasAttribute("data-shown") && el.getBoundingClientRect().top < window.innerHeight) {
          el.setAttribute("data-shown", "");
          io.unobserve(el);
        }
      });
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(sweep);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
      io.disconnect();
      root.classList.remove("reveal-ready");
    };
  }, []);
}
