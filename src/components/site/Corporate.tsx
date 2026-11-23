import { Briefcase, HeartPulse, School, Sparkles, type LucideIcon } from "lucide-react";
import { programs } from "@/content/site";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import lotusCream from "@/assets/lotus-logo-cream.png.asset.json";

const icons: Record<(typeof programs)[number]["icon"], LucideIcon> = {
  briefcase: Briefcase,
  heart: HeartPulse,
  school: School,
  sparkles: Sparkles,
};

export function Corporate() {
  return (
    <section id="corporate" className="section relative overflow-hidden bg-brown">
      <img
        src={lotusCream.url}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -bottom-16 w-[26rem] opacity-[0.05] md:w-[34rem]"
      />
      <div className="container-site relative">
        <SectionHeading
          tone="cream"
          eyebrow="Corporate & School Programs"
          title="Wellbeing for teams and young minds"
          description="Thoughtfully designed programs that bring the calm and focus of yoga into offices and classrooms."
        />
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {programs.map((p, i) => {
            const Icon = icons[p.icon];
            return (
              <Reveal key={p.title} delay={i * 100} as="article">
                <div className="group h-full rounded-[1.5rem] border border-cream/10 bg-cream/[0.04] p-7 transition-all duration-500 hover:-translate-y-1 hover:border-gold/60 hover:bg-cream/[0.08]">
                  <div className="grid h-14 w-14 place-items-center rounded-full border border-gold/50 text-gold transition-colors group-hover:bg-gold group-hover:text-cream-soft">
                    <Icon className="h-6 w-6" strokeWidth={1.5} />
                  </div>
                  <h3 className="section-title mt-6 text-2xl text-cream">{p.title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-cream/70">{p.description}</p>
                </div>
              </Reveal>
            );
          })}
        </div>
        <div className="mt-12 text-center">
          <Button asChild variant="brand" size="pillLg" className="hover:bg-cream hover:text-brown">
            <a
              href={whatsappUrl("Namaste! I'd like to enquire about your Corporate / School yoga programs.")}
              target="_blank"
              rel="noopener noreferrer"
            >
              Enquire Now
            </a>
          </Button>
        </div>
      </div>
    </section>
  );
}
