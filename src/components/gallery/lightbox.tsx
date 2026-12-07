import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import type { Photo } from "@/components/home/photos";

const LightboxContext = createContext<(photo: Photo) => void>(() => {});

/** Opens the page's lightbox at the given photo. */
export const useLightbox = () => useContext(LightboxContext);

/**
 * One lightbox for every photo on the page: fades in over 250ms, arrows and Esc on the keyboard,
 * previous / next / close buttons, never advances by itself.
 */
export function LightboxProvider({ photos, children }: { photos: readonly Photo[]; children: ReactNode }) {
  const [index, setIndex] = useState<number | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const openerRef = useRef<HTMLElement | null>(null);
  const count = photos.length;

  const open = useCallback(
    (photo: Photo) => {
      const i = photos.findIndex((p) => p.src === photo.src);
      if (i < 0) return;
      openerRef.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
      setIndex(i);
    },
    [photos],
  );
  const close = useCallback(() => {
    setIndex(null);
    openerRef.current?.focus();
  }, []);
  const step = useCallback((d: number) => setIndex((i) => (i === null ? i : (i + d + count) % count)), [count]);

  const isOpen = index !== null;
  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      else if (e.key === "ArrowRight") step(1);
      else if (e.key === "ArrowLeft") step(-1);
      else if (e.key === "Tab") {
        // Keep focus on the lightbox's own buttons.
        const buttons = Array.from(document.querySelectorAll<HTMLButtonElement>("[data-lightbox] button"));
        const first = buttons[0];
        const last = buttons[buttons.length - 1];
        if (!first || !last) return;
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen, close, step]);

  const photo = index === null ? undefined : photos[index];
  const value = useMemo(() => open, [open]);
  const control =
    "flex size-11 items-center justify-center text-ivory transition-opacity duration-250 hover:opacity-60 focus-visible:opacity-60";

  return (
    <LightboxContext.Provider value={value}>
      {children}
      {photo && index !== null ? (
        <div
          data-lightbox=""
          role="dialog"
          aria-modal="true"
          aria-label="Photo viewer"
          className="lightbox fixed inset-0 z-[100] flex items-center justify-center bg-[color-mix(in_oklab,var(--ink)_95%,transparent)]"
          onClick={close}
        >
          <button ref={closeRef} type="button" aria-label="Close photo viewer" onClick={close} className={`${control} absolute right-3 top-3 md:right-6 md:top-6`}>
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M3 3l14 14M17 3L3 17" />
            </svg>
          </button>
          <button
            type="button"
            aria-label="Previous photo"
            onClick={(e) => {
              e.stopPropagation();
              step(-1);
            }}
            className={`${control} absolute left-1 top-1/2 -translate-y-1/2 md:left-6`}
          >
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M27 10H2M10 2l-8 8 8 8" />
            </svg>
          </button>
          <img
            key={photo.src}
            src={photo.src}
            alt={photo.alt}
            width={photo.width}
            height={photo.height}
            onClick={(e) => e.stopPropagation()}
            className="lightbox-photo max-h-[82svh] w-auto max-w-[calc(100vw-96px)] object-contain md:max-w-[calc(100vw-200px)]"
          />
          <button
            type="button"
            aria-label="Next photo"
            onClick={(e) => {
              e.stopPropagation();
              step(1);
            }}
            className={`${control} absolute right-1 top-1/2 -translate-y-1/2 md:right-6`}
          >
            <svg width="28" height="20" viewBox="0 0 28 20" fill="none" stroke="currentColor" strokeWidth="1" aria-hidden="true">
              <path d="M1 10h25M18 2l8 8-8 8" />
            </svg>
          </button>
          <p aria-live="polite" className="eyebrow absolute bottom-5 left-1/2 -translate-x-1/2 text-ivory">
            {index + 1} / {count}
          </p>
        </div>
      ) : null}
    </LightboxContext.Provider>
  );
}
