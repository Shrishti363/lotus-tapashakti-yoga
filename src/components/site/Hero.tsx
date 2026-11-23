import { useCallback, useEffect, useState } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";
import hero1 from "@/assets/yoga-hero-1.webp.asset.json";
import hero2 from "@/assets/yoga-hero-2.webp.asset.json";
import hero3 from "@/assets/yoga-hero-3.webp.asset.json";
import { heroSlides } from "@/content/site";
import { cn } from "@/lib/utils";
import { BookTrialButton } from "./booking";

const images = [
  { src: hero1.url, alt: "Woman in tree pose on a terrace at sunrise" },
  { src: hero2.url, alt: "Group practising warrior pose in a sunlit studio" },
  { src: hero3.url, alt: "Woman practising alternate-nostril pranayama breathing" },
];

const INTERVAL = 6500;

export function Hero() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const count = heroSlides.length;

  const go = useCallback((next: number) => setIndex((next + count) % count), [count]);

  useEffect(() => {
    if (paused) return;
    const t = window.setTimeout(() => go(index + 1), INTERVAL);
    return () => window.clearTimeout(t);
  }, [index, paused, go]);

  return (
    <section
      id="home"
      aria-roledescription="carousel"
      aria-label="Welcome slideshow"
      className="relative h-[100svh] min-h-[620px] overflow-hidden bg-brown-deep"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {heroSlides.map((slide, i) => {
        const isActive = i === index;
        const img = images[i % images.length]!;
        return (
          <div
            key={slide.title}
            role="group"
            aria-roledescription="slide"
            aria-label={`${i + 1} of ${count}`}
            aria-hidden={!isActive}
            className={cn(
              "absolute inset-0 transition-opacity duration-[1400ms] ease-out",
              isActive ? "z-10 opacity-100" : "z-0 opacity-0",
            )}
          >
            <img
              src={img.src}
              alt={img.alt}
              loading={i === 0 ? "eager" : "lazy"}
              fetchPriority={i === 0 ? "high" : "auto"}
              className={cn("absolute inset-0 h-full w-full object-cover", isActive && "animate-slow-zoom")}
            />
            <div className="absolute inset-0 bg-overlay" />
            <div className="absolute inset-0 bg-gradient-to-r from-brown-deep/80 via-brown-deep/30 to-transparent" />

            <div className="container-site relative flex h-full items-center pt-16">
              {isActive && (
                <div className="max-w-2xl">
                  <p className="eyebrow animate-fade-up text-sand">{slide.eyebrow}</p>
                  <h1 className="section-title mt-5 animate-fade-up text-5xl text-cream [animation-delay:120ms] sm:text-6xl lg:text-7xl">
                    {slide.title}
                    <span className="mt-3 block text-[0.55em] italic text-sand">{slide.highlight}</span>
                  </h1>
                  <p className="mt-6 max-w-xl animate-fade-up text-base leading-relaxed text-cream/85 [animation-delay:240ms] md:text-lg">
                    {slide.description}
                  </p>
                  <div className="mt-9 flex animate-fade-up flex-wrap gap-3 [animation-delay:360ms]">
                    <BookTrialButton />
                    <a
                      href="#offerings"
                      className="inline-flex h-12 items-center rounded-full border border-cream/40 px-7 text-[0.95rem] font-medium text-cream transition-colors hover:bg-cream hover:text-brown"
                    >
                      Explore Offerings
                    </a>
                  </div>
                </div>
              )}
            </div>
          </div>
        );
      })}

      <div className="absolute inset-x-0 bottom-8 z-20">
        <div className="container-site flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5" role="tablist" aria-label="Choose slide">
            {heroSlides.map((s, i) => (
              <button
                key={s.title}
                type="button"
                role="tab"
                aria-selected={i === index}
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => go(i)}
                className={cn(
                  "h-2 rounded-full transition-all duration-500",
                  i === index ? "w-10 bg-gold" : "w-2 bg-cream/50 hover:bg-cream",
                )}
              />
            ))}
          </div>
          <div className="flex gap-2">
            <button
              type="button"
              onClick={() => go(index - 1)}
              aria-label="Previous slide"
              className="grid h-12 w-12 place-items-center rounded-full border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-brown"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button
              type="button"
              onClick={() => go(index + 1)}
              aria-label="Next slide"
              className="grid h-12 w-12 place-items-center rounded-full border border-cream/35 text-cream transition-colors hover:bg-cream hover:text-brown"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
