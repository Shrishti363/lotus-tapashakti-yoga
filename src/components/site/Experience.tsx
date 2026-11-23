import { Instagram, Play } from "lucide-react";
import { contact, reels } from "@/content/site";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

/**
 * Placeholder tiles for Instagram reels/videos.
 * To embed real posts, replace a tile with Instagram's embed code for that post.
 */
const tones = [
  "from-brown to-brown-deep",
  "from-gold to-brown",
  "from-sand to-gold",
  "from-brown-deep to-gold",
  "from-gold/80 to-brown-deep",
  "from-brown to-gold",
];

export function Experience() {
  return (
    <section id="experience" className="section bg-cream">
      <div className="container-site">
        <SectionHeading
          eyebrow="Experience Yoga"
          title="Moments from our mat"
          description="Glimpses of practice, breath and community — follow along on Instagram for daily inspiration."
        />
        <div className="mt-14 grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6">
          {reels.map((r, i) => (
            <Reveal key={r.caption} delay={(i % 3) * 100}>
              <a
                href={contact.socials.instagram}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Watch "${r.caption}" on Instagram`}
                className={cn(
                  "group relative block aspect-[9/14] overflow-hidden rounded-[1.5rem] bg-gradient-to-br shadow-soft transition-all duration-500 hover:-translate-y-1 hover:shadow-lift",
                  tones[i % tones.length],
                )}
              >
                <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-cream/15 px-3 py-1 text-[0.7rem] uppercase tracking-[0.15em] text-cream backdrop-blur">
                  <Instagram className="h-3.5 w-3.5" /> {r.kind}
                </span>
                <span className="absolute inset-0 grid place-items-center">
                  <span className="grid h-16 w-16 place-items-center rounded-full bg-cream/20 text-cream backdrop-blur transition-transform duration-500 group-hover:scale-110">
                    <Play className="ml-1 h-6 w-6" fill="currentColor" />
                  </span>
                </span>
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-brown-deep/80 to-transparent p-4 pt-12 text-sm font-medium text-cream md:p-5 md:text-base">
                  {r.caption}
                </span>
              </a>
            </Reveal>
          ))}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="brand" size="pillLg">
            <a href={contact.socials.instagram} target="_blank" rel="noopener noreferrer">
              <Instagram /> Follow us on Instagram
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
