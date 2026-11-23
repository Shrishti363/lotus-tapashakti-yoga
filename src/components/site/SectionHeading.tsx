import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";

type Props = {
  eyebrow: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "center" | "left";
  tone?: "brown" | "cream";
  className?: string;
};

export function SectionHeading({ eyebrow, title, description, align = "center", tone = "brown", className }: Props) {
  return (
    <Reveal className={cn("max-w-2xl", align === "center" && "mx-auto text-center", className)}>
      <p className="eyebrow">{eyebrow}</p>
      <h2
        className={cn(
          "section-title mt-4 text-4xl md:text-5xl",
          tone === "cream" ? "text-cream" : "text-brown",
        )}
      >
        {title}
      </h2>
      <div className={cn("mt-5 flex items-center gap-3", align === "center" && "justify-center")}>
        <span className="h-px w-10 bg-gold/60" />
        <span className="h-1.5 w-1.5 rotate-45 bg-gold" />
        <span className="h-px w-10 bg-gold/60" />
      </div>
      {description && (
        <p
          className={cn(
            "mt-5 text-[0.95rem] leading-relaxed md:text-base",
            tone === "cream" ? "text-cream/80" : "text-muted-foreground",
          )}
        >
          {description}
        </p>
      )}
    </Reveal>
  );
}
