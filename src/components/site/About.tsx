import { Check, Quote } from "lucide-react";
import philosophyImg from "@/assets/yoga-philosophy.webp.asset.json";
import instructorImg from "@/assets/yoga-instructor.webp.asset.json";
import { about, instructor } from "@/content/site";
import { BookTrialButton } from "./booking";
import { Reveal } from "./Reveal";

export function About() {
  return (
    <section id="about" className="section bg-cream">
      <div className="container-site">
        {/* Philosophy */}
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-20">
          <Reveal className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-lift">
              <img
                src={philosophyImg.url}
                alt="Yoga mat, singing bowl, lotus flower and mala beads"
                loading="lazy"
                className="aspect-[4/5] w-full object-cover sm:aspect-square"
              />
            </div>
            <div className="absolute -bottom-6 -right-2 hidden rounded-2xl bg-brown px-6 py-5 text-cream shadow-lift sm:block md:-right-6">
              <p className="font-serif text-3xl italic">tapas + shakti</p>
              <p className="mt-1 text-xs uppercase tracking-[0.2em] text-sand">discipline · energy</p>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <p className="eyebrow">About Yogatapashakti</p>
            <h2 className="section-title mt-4 text-4xl text-brown md:text-5xl">{about.title}</h2>
            <div className="mt-6 space-y-4 text-[0.95rem] leading-relaxed text-muted-foreground md:text-base">
              {about.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
            <ul className="mt-7 flex flex-wrap gap-2.5">
              {about.pillars.map((p) => (
                <li
                  key={p}
                  className="inline-flex items-center gap-2 rounded-full bg-sand/70 px-4 py-2 text-sm text-brown"
                >
                  <Check className="h-4 w-4 text-gold" /> {p}
                </li>
              ))}
            </ul>
            <BookTrialButton className="mt-9" />
          </Reveal>
        </div>

        {/* Instructor */}
        <Reveal className="mt-24 md:mt-32">
          <div className="relative overflow-hidden rounded-[2rem] bg-sand p-6 shadow-soft sm:p-10 lg:p-14">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full border border-gold/25"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-10 -top-10 h-44 w-44 rounded-full border border-gold/25"
            />
            <div className="relative grid items-center gap-10 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16">
              <div className="relative mx-auto w-full max-w-sm">
                <div className="absolute inset-0 translate-x-4 translate-y-4 rounded-[1.75rem] border-2 border-gold/50" />
                <img
                  src={instructorImg.url}
                  alt={`${instructor.name}, yoga instructor`}
                  loading="lazy"
                  className="relative aspect-[4/5] w-full rounded-[1.75rem] object-cover"
                />
              </div>
              <div>
                <p className="eyebrow">{instructor.title}</p>
                <h3 className="section-title mt-4 text-4xl text-brown md:text-5xl">{instructor.name}</h3>
                <p className="mt-2 font-display text-sm uppercase tracking-[0.22em] text-brown/70">
                  {instructor.role}
                </p>
                <Quote className="mt-6 h-7 w-7 text-gold" aria-hidden="true" />
                <div className="mt-3 space-y-4 text-[0.95rem] leading-relaxed text-brown/80 md:text-base">
                  {instructor.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <dl className="mt-8 grid grid-cols-3 gap-3 border-y border-brown/15 py-6">
                  {instructor.highlights.map((h) => (
                    <div key={h.label} className="text-center sm:text-left">
                      <dt className="sr-only">{h.label}</dt>
                      <dd className="font-serif text-3xl text-brown md:text-4xl">{h.value}</dd>
                      <dd className="mt-1 text-xs uppercase tracking-[0.12em] text-brown/70">{h.label}</dd>
                    </div>
                  ))}
                </dl>
                <BookTrialButton className="mt-8" />
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
