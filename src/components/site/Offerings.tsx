import { Building2, Monitor, Users, type LucideIcon } from "lucide-react";
import { offerings } from "@/content/site";
import { BookTrialButton } from "./booking";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const icons: Record<(typeof offerings)[number]["icon"], LucideIcon> = {
  monitor: Monitor,
  users: Users,
  building: Building2,
};

const classTypeFor = ["Online Classes", "Personal / Group Sessions", "School & Corporate Workshops"];

export function Offerings() {
  return (
    <section id="offerings" className="section bg-sand">
      <div className="container-site">
        <SectionHeading
          eyebrow="Our Offerings"
          title="Find the practice that fits your life"
          description="Every format carries the same care, tradition and personal attention — choose what suits you best."
        />
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {offerings.map((o, i) => {
            const Icon = icons[o.icon];
            return (
              <Reveal key={o.title} delay={i * 120} as="article">
                <div className="group flex h-full flex-col rounded-[1.75rem] bg-cream p-8 shadow-soft transition-all duration-500 hover:-translate-y-1.5 hover:shadow-lift">
                  <div className="grid h-16 w-16 place-items-center rounded-2xl bg-sand text-gold transition-colors duration-500 group-hover:bg-gold group-hover:text-cream-soft">
                    <Icon className="h-7 w-7" strokeWidth={1.5} />
                  </div>
                  <p className="mt-7 font-display text-xs tracking-[0.25em] text-gold">0{i + 1}</p>
                  <h3 className="section-title mt-2 text-3xl text-brown">{o.title}</h3>
                  <p className="mt-4 flex-1 text-[0.95rem] leading-relaxed text-muted-foreground">{o.description}</p>
                  <BookTrialButton size="pill" className="mt-8 self-start" classType={classTypeFor[i]} />
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
