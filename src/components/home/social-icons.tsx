import { Facebook, Instagram, Youtube } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { SOCIALS } from "./site-links";

const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round", strokeLinejoin: "round" } as const;

function TikTok({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5" />
      <path d="M14 3c.4 2.6 2.2 4.4 5 4.6" />
    </svg>
  );
}

function Pinterest({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...stroke}>
      <circle cx="12" cy="12" r="9" />
      <path d="M10.5 20.5 12.6 11" />
      <path d="M9.2 13.6c-.9-2.8 1-5.6 3.8-5.6 2.4 0 3.8 1.6 3.8 3.6 0 2.6-1.4 4.4-3.2 4.4-1 0-1.7-.7-1.5-1.6" />
    </svg>
  );
}

const ICONS: Record<string, (p: { className?: string }) => ReactNode> = {
  TikTok,
  Pinterest,
  Facebook: ({ className }) => <Facebook className={className} strokeWidth={1.5} aria-hidden="true" />,
  Instagram: ({ className }) => <Instagram className={className} strokeWidth={1.5} aria-hidden="true" />,
  YouTube: ({ className }) => <Youtube className={className} strokeWidth={1.5} aria-hidden="true" />,
};

/** Jean's social profiles as small line icons (Emily Dumont header/footer). */
export function SocialIcons({
  only,
  className,
  iconClassName,
}: {
  only?: readonly string[];
  className?: string;
  iconClassName?: string;
}) {
  const list = only ? SOCIALS.filter((s) => only.includes(s.label)) : SOCIALS;
  return (
    <ul className={cn("flex items-center", className)} aria-label="Social media">
      {list.map((s) => {
        const Icon = ICONS[s.label];
        return (
          <li key={s.label}>
            <a
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Blue Llama Events on ${s.label}`}
              className="flex size-9 items-center justify-center transition-opacity duration-[250ms] hover:opacity-60"
            >
              {Icon ? <Icon className={cn("size-4", iconClassName)} /> : null}
            </a>
          </li>
        );
      })}
    </ul>
  );
}
