import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

/** Continuous slow CSS loop; content is rendered twice so the -50% shift is seamless. Pauses on hover. */
export function Marquee({
  children,
  duration = 40,
  className,
  label,
}: {
  children: ReactNode;
  duration?: number;
  className?: string;
  label: string;
}) {
  return (
    <div className={cn("marquee overflow-hidden", className)} role="marquee" aria-label={label}>
      <div className="marquee-track" style={{ "--marquee-duration": `${duration}s` } as CSSProperties}>
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}
