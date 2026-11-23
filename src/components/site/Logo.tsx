import lotusBrown from "@/assets/lotus-logo-brown.png.asset.json";
import lotusCream from "@/assets/lotus-logo-cream.png.asset.json";
import { cn } from "@/lib/utils";

type LogoProps = { tone?: "brown" | "cream"; className?: string; size?: "sm" | "md" };

export function Logo({ tone = "brown", className, size = "md" }: LogoProps) {
  const src = tone === "cream" ? lotusCream.url : lotusBrown.url;
  return (
    <span className={cn("flex min-w-0 items-center gap-2.5", className)}>
      <img
        src={src}
        alt=""
        aria-hidden="true"
        className={cn("w-auto shrink-0", size === "sm" ? "h-8" : "h-10 md:h-11")}
      />
      <span
        className={cn(
          "wordmark truncate",
          size === "sm" ? "text-[0.8rem]" : "text-[0.85rem] md:text-base",
          tone === "cream" ? "text-cream" : "text-brown",
        )}
      >
        Yogatapashakti<sup className="ml-0.5 text-[0.55em] tracking-normal">™</sup>
      </span>
    </span>
  );
}
