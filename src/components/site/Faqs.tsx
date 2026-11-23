import { BookOpen, CalendarClock, Sprout, type LucideIcon } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { faqGroups } from "@/content/site";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const groupIcons: LucideIcon[] = [BookOpen, Sprout, CalendarClock];

export function Faqs() {
  return (
    <section id="faqs" className="section bg-sand">
      <div className="container-site">
        <SectionHeading
          eyebrow="FAQs"
          title="Questions, gently answered"
          description="Everything you might want to know before stepping onto the mat."
        />
        <div className="mx-auto mt-14 grid max-w-4xl gap-6">
          {faqGroups.map((group, gi) => {
            const Icon = groupIcons[gi] ?? BookOpen;
            return (
              <Reveal key={group.title} delay={gi * 80}>
                <div className="rounded-[1.75rem] bg-cream p-6 shadow-soft sm:p-8">
                  <div className="flex items-center gap-3">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-sand text-gold">
                      <Icon className="h-5 w-5" strokeWidth={1.6} />
                    </span>
                    <h3 className="font-display text-sm font-medium uppercase tracking-[0.22em] text-brown">
                      {group.title}
                    </h3>
                  </div>
                  <Accordion type="single" collapsible className="mt-4">
                    {group.items.map((item, i) => (
                      <AccordionItem key={item.q} value={`${gi}-${i}`} className="border-sand">
                        <AccordionTrigger className="py-5 text-base font-medium text-brown hover:text-gold hover:no-underline">
                          {item.q}
                        </AccordionTrigger>
                        <AccordionContent className="text-[0.95rem] leading-relaxed text-muted-foreground">
                          {item.a}
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
