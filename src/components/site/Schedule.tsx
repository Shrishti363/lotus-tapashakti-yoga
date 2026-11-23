import { useMemo, useState } from "react";
import {
  addMonths,
  eachDayOfInterval,
  endOfMonth,
  endOfWeek,
  format,
  isSameDay,
  isSameMonth,
  parseISO,
  startOfMonth,
  startOfWeek,
} from "date-fns";
import { CalendarDays, ChevronLeft, ChevronRight, Clock, Mail, MapPin, Monitor } from "lucide-react";
import { upcomingEvents, weeklySchedule } from "@/content/site";
import { Button } from "@/components/ui/button";
import { whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const events = upcomingEvents.map((e) => ({ ...e, day: parseISO(e.date) }));
const weekdayLabels = ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"];

export function Schedule() {
  const [month, setMonth] = useState(() => startOfMonth(events[0]?.day ?? new Date()));
  const [selected, setSelected] = useState<string | null>(null);

  const days = useMemo(
    () =>
      eachDayOfInterval({
        start: startOfWeek(startOfMonth(month), { weekStartsOn: 1 }),
        end: endOfWeek(endOfMonth(month), { weekStartsOn: 1 }),
      }),
    [month],
  );

  return (
    <section id="schedule" className="section bg-sand">
      <div className="container-site">
        <SectionHeading
          eyebrow="Class Schedule & Calendar"
          title="Plan your week of practice"
          description="Regular batches run through the week, both in studio and online. Timings may change on holidays — check with us on WhatsApp."
        />

        {/* Weekly timetable */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {weeklySchedule.map((d, i) => (
            <Reveal key={d.day} delay={(i % 3) * 90} as="article">
              <div className="h-full rounded-[1.5rem] bg-cream p-6 shadow-soft">
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-sm font-medium uppercase tracking-[0.24em] text-brown">{d.day}</h3>
                  <span className="text-xs text-muted-foreground">{d.sessions.length} sessions</span>
                </div>
                <ul className="mt-4 space-y-3">
                  {d.sessions.map((s) => (
                    <li key={s.time + s.name} className="flex items-start gap-3 rounded-xl bg-sand/50 p-3">
                      <Clock className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                      <div className="min-w-0">
                        <p className="text-sm font-medium text-brown">{s.name}</p>
                        <p className="text-xs text-muted-foreground">{s.time}</p>
                      </div>
                      <span className="ml-auto inline-flex shrink-0 items-center gap-1 rounded-full border border-gold/40 px-2.5 py-0.5 text-[0.7rem] text-brown">
                        {s.mode === "Online" ? <Monitor className="h-3 w-3" /> : <MapPin className="h-3 w-3" />}
                        {s.mode}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>

        {/* Calendar + events */}
        <div className="mt-16 grid gap-6 lg:grid-cols-[1fr_1.1fr]">
          <Reveal>
            <div className="rounded-[1.75rem] bg-cream p-6 shadow-soft sm:p-8">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-brown">
                  <CalendarDays className="h-5 w-5 text-gold" />
                  <h3 className="section-title text-2xl">{format(month, "MMMM yyyy")}</h3>
                </div>
                <div className="flex gap-1.5">
                  <button
                    type="button"
                    aria-label="Previous month"
                    onClick={() => setMonth((m) => addMonths(m, -1))}
                    className="grid h-9 w-9 place-items-center rounded-full border border-brown/15 text-brown hover:bg-sand"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    aria-label="Next month"
                    onClick={() => setMonth((m) => addMonths(m, 1))}
                    className="grid h-9 w-9 place-items-center rounded-full border border-brown/15 text-brown hover:bg-sand"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
              <div className="mt-6 grid grid-cols-7 gap-1 text-center">
                {weekdayLabels.map((w) => (
                  <span key={w} className="pb-2 text-[0.7rem] font-medium uppercase tracking-[0.15em] text-muted-foreground">
                    {w}
                  </span>
                ))}
                {days.map((day) => {
                  const event = events.find((e) => isSameDay(e.day, day));
                  const inMonth = isSameMonth(day, month);
                  const isSunday = day.getDay() === 0;
                  return (
                    <button
                      key={day.toISOString()}
                      type="button"
                      disabled={!event}
                      onClick={() => event && setSelected(event.date)}
                      aria-label={event ? `${format(day, "d MMMM")}: ${event.title}` : format(day, "d MMMM")}
                      className={cn(
                        "relative mx-auto grid aspect-square w-full max-w-11 place-items-center rounded-full text-sm transition-colors",
                        !inMonth && "text-brown/25",
                        inMonth && !event && (isSunday ? "text-brown/40" : "text-brown"),
                        event && "bg-gold font-medium text-cream-soft hover:bg-brown",
                        event && selected === event.date && "ring-2 ring-brown ring-offset-2 ring-offset-cream",
                      )}
                    >
                      {format(day, "d")}
                    </button>
                  );
                })}
              </div>
              <div className="mt-6 flex flex-wrap gap-4 text-xs text-muted-foreground">
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-gold" /> Workshop / event
                </span>
                <span className="inline-flex items-center gap-2">
                  <span className="h-3 w-3 rounded-full bg-sand" /> Regular classes Mon–Sat
                </span>
              </div>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <div className="flex h-full flex-col rounded-[1.75rem] bg-brown p-6 text-cream shadow-lift sm:p-8">
              <p className="eyebrow text-sand">Upcoming</p>
              <h3 className="section-title mt-3 text-3xl">Workshops & events</h3>
              <ul className="mt-6 flex-1 space-y-3">
                {events.map((e) => (
                  <li key={e.date}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelected(e.date);
                        setMonth(startOfMonth(e.day));
                      }}
                      className={cn(
                        "flex w-full items-center gap-4 rounded-2xl border p-4 text-left transition-colors",
                        selected === e.date ? "border-gold bg-cream/10" : "border-cream/10 hover:border-cream/30",
                      )}
                    >
                      <span className="grid h-14 w-14 shrink-0 place-items-center rounded-xl bg-cream text-brown">
                        <span className="text-center leading-none">
                          <span className="block font-serif text-2xl">{format(e.day, "d")}</span>
                          <span className="text-[0.65rem] uppercase tracking-[0.15em]">{format(e.day, "MMM")}</span>
                        </span>
                      </span>
                      <span className="min-w-0">
                        <span className="block font-medium">{e.title}</span>
                        <span className="block text-sm text-cream/70">{e.detail}</span>
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
              <div className="mt-8 flex flex-wrap gap-3">
                <Button asChild variant="whatsapp" size="pill">
                  <a
                    href={whatsappUrl("Namaste! I'd like to enquire about your class schedule and upcoming workshops.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon /> Enquire on WhatsApp
                  </a>
                </Button>
                <Button asChild variant="creamOutline" size="pill">
                  <a href="#contact">
                    <Mail /> Contact Us
                  </a>
                </Button>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
