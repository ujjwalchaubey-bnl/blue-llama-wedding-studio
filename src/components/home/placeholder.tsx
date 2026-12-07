import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";
import type { Photo } from "./photos";

type PlaceholderProps = {
  /** What image goes here, plus its size/ratio, shown in uppercase. */
  label: string;
  /** CSS aspect-ratio, e.g. "3 / 4". Omit when the parent sets the size. */
  ratio?: string;
  shape?: "rect" | "arch";
  className?: string;
  innerClassName?: string;
  style?: CSSProperties;
  /** Reveal on scroll with a soft zoom inside the frame. */
  reveal?: boolean;
  /** Reveal style: "image" fades with the frame fixed (default); "arch" rises 32px. */
  revealKind?: "image" | "arch";
  delay?: number;
  /** Real photo for this slot; without one the labelled empty box shows. */
  photo?: Photo;
  /** Show the photo in black and white. */
  bw?: boolean;
  /** CSS object-position for the crop, e.g. "50% 30%". */
  position?: string;
  /** First image a visitor sees: load at once, at high priority. */
  eager?: boolean;
  /** Extra classes for the photo itself (e.g. a one-off zoom). */
  imgClassName?: string;
};

/**
 * Image slot with a fixed aspect ratio. With `photo` it shows that picture cropped to the frame
 * (object-cover); without one it is the labelled empty box (warm-grey fill, dashed gold border).
 */
export function Placeholder({
  label,
  ratio,
  shape = "rect",
  className,
  innerClassName,
  style,
  reveal = true,
  revealKind = "image",
  delay = 0,
  photo,
  bw = false,
  position,
  eager = false,
  imgClassName,
}: PlaceholderProps) {
  const merged: CSSProperties = {
    ...style,
    ...(ratio ? { aspectRatio: ratio } : {}),
    ...(reveal ? ({ "--reveal-delay": `${delay}ms` } as CSSProperties) : {}),
  };
  if (photo) {
    return (
      <div
        data-photo=""
        {...(reveal ? { "data-reveal": revealKind } : {})}
        className={cn("relative overflow-hidden bg-placeholder", shape === "arch" && "arch", className)}
        style={merged}
      >
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={eager ? "eager" : "lazy"}
          {...(eager ? { fetchPriority: "high" as const } : {})}
          decoding="async"
          className={cn("ph-inner absolute inset-0 size-full object-cover", bw && "grayscale", imgClassName)}
          {...(position ? { style: { objectPosition: position } } : {})}
        />
      </div>
    );
  }
  return (
    <div
      role="img"
      aria-label={`Image placeholder: ${label}`}
      data-placeholder=""
      {...(reveal ? { "data-reveal": revealKind } : {})}
      className={cn(
        "relative overflow-hidden border border-dashed border-gold",
        shape === "arch" && "arch",
        className,
      )}
      style={merged}
    >
      <div
        className={cn(
          "ph-inner absolute inset-0 flex items-center justify-center bg-placeholder p-4",
          innerClassName,
        )}
      >
        <span className="max-w-[26ch] text-center font-sans text-[10px] font-medium uppercase leading-relaxed tracking-[0.18em] text-ink/80 md:text-[11px]">
          {label}
        </span>
      </div>
    </div>
  );
}
