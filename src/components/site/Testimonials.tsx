import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Play, Quote, Star } from "lucide-react";
import { Carousel, CarouselContent, CarouselItem, type CarouselApi } from "@/components/ui/carousel";
import { testimonials, videoTestimonials } from "@/content/site";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

function initials(name: string) {
  return name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2);
}

export function Testimonials() {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [snaps, setSnaps] = useState<number[]>([]);

  useEffect(() => {
    if (!api) return;
    const update = () => {
      setSnaps(api.scrollSnapList());
      setCurrent(api.selectedScrollSnap());
    };
    update();
    api.on("select", update);
    api.on("reInit", update);
    const timer = window.setInterval(() => api.scrollNext(), 6000);
    return () => {
      window.clearInterval(timer);
      api.off("select", update);
      api.off("reInit", update);
    };
  }, [api]);

  return (
    <section id="testimonials" className="section bg-cream">
      <div className="container-site">
        <SectionHeading
          eyebrow="Testimonials"
          title="Kind words from our community"
          description="Stories of strength, calm and transformation from students who practise with us."
        />

        <Reveal className="mt-14">
          <Carousel setApi={setApi} opts={{ align: "start", loop: true }} aria-label="Student testimonials">
            <CarouselContent className="-ml-5">
              {testimonials.map((t) => (
                <CarouselItem key={t.name} className="basis-full pl-5 md:basis-1/2 lg:basis-1/3">
                  <figure className="flex h-full flex-col rounded-[1.75rem] bg-sand/60 p-7 md:p-8">
                    <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
                    <div className="mt-4 flex gap-1" aria-label={`${t.rating} out of 5 stars`}>
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn("h-4 w-4", i < t.rating ? "fill-gold text-gold" : "text-brown/20")}
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <blockquote className="mt-4 flex-1 font-serif text-xl leading-snug text-brown md:text-[1.35rem]">
                      “{t.quote}”
                    </blockquote>
                    <figcaption className="mt-7 flex items-center gap-3 border-t border-brown/10 pt-5">
                      <span className="grid h-12 w-12 shrink-0 place-items-center rounded-full bg-brown font-display text-sm tracking-widest text-cream">
                        {initials(t.name)}
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium text-brown">{t.name}</span>
                        <span className="block text-xs uppercase tracking-[0.14em] text-muted-foreground">
                          {t.role}
                        </span>
                      </span>
                    </figcaption>
                  </figure>
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
          <div className="mt-8 flex items-center justify-between gap-4">
            <div className="flex gap-2">
              {snaps.map((_, i) => (
                <button
                  key={i}
                  type="button"
                  aria-label={`Go to testimonial ${i + 1}`}
                  onClick={() => api?.scrollTo(i)}
                  className={cn(
                    "h-2 rounded-full transition-all duration-500",
                    i === current ? "w-8 bg-gold" : "w-2 bg-brown/20 hover:bg-brown/40",
                  )}
                />
              ))}
            </div>
            <div className="flex gap-2">
              <button
                type="button"
                aria-label="Previous testimonial"
                onClick={() => api?.scrollPrev()}
                className="grid h-11 w-11 place-items-center rounded-full border border-brown/20 text-brown transition-colors hover:bg-brown hover:text-cream"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next testimonial"
                onClick={() => api?.scrollNext()}
                className="grid h-11 w-11 place-items-center rounded-full border border-brown/20 text-brown transition-colors hover:bg-brown hover:text-cream"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </Reveal>

        <div className="mt-20">
          <Reveal>
            <h3 className="font-display text-sm uppercase tracking-[0.25em] text-brown">Video testimonials</h3>
          </Reveal>
          {/* Placeholders: swap each tile for a YouTube/Instagram embed when videos are ready. */}
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {videoTestimonials.map((v, i) => (
              <Reveal key={v.name} delay={i * 100}>
                <div className="group relative aspect-video overflow-hidden rounded-[1.5rem] bg-gradient-to-br from-brown to-brown-deep shadow-soft">
                  <span className="absolute inset-0 grid place-items-center">
                    <span className="grid h-16 w-16 place-items-center rounded-full bg-gold text-cream-soft shadow-lift transition-transform duration-500 group-hover:scale-110">
                      <Play className="ml-1 h-6 w-6" fill="currentColor" />
                    </span>
                  </span>
                  <span className="absolute inset-x-0 bottom-0 flex items-center justify-between p-4 text-sm text-cream">
                    <span className="truncate">{v.name}</span>
                    <span className="shrink-0 rounded-full bg-cream/15 px-2.5 py-0.5 text-xs">{v.duration}</span>
                  </span>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
