import type { Photo } from "@/components/home/photos";
import { Placeholder } from "@/components/home/placeholder";
import { cn } from "@/lib/utils";
import { useLightbox } from "./lightbox";

type PhotoButtonProps = {
  photo: Photo;
  /** Slot description, kept for the day a photo is missing. */
  label: string;
  /** Classes for the button: position, width, offsets. */
  className?: string;
  /** Classes for the frame: aspect ratio, border. */
  frameClassName?: string;
  eager?: boolean;
  reveal?: boolean;
  delay?: number;
  position?: string;
};

/** A gallery photo that opens the lightbox on click. Every photo on the page goes through this. */
export function PhotoButton({ photo, label, className, frameClassName, eager = false, reveal = true, delay = 0, position }: PhotoButtonProps) {
  const open = useLightbox();
  return (
    <button
      type="button"
      onClick={() => open(photo)}
      aria-label={`Open photo: ${photo.alt}`}
      className={cn("block cursor-zoom-in text-left", className)}
    >
      <Placeholder
        label={label}
        photo={photo}
        eager={eager}
        reveal={reveal}
        delay={delay}
        {...(position ? { position } : {})}
        className={cn("size-full", frameClassName)}
      />
    </button>
  );
}
