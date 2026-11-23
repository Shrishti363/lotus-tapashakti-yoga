import { useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Clock, Mail, MapPin, Phone, Send } from "lucide-react";
import { Button } from "@/components/ui/button";
import { classTypes, contact } from "@/content/site";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";
import { errorClass, fieldClass, labelClass } from "./form-styles";
import { WhatsAppIcon } from "./icons";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";
import { Socials } from "./Socials";

const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,15}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(120),
  interest: z.string().min(1, "Please choose an option"),
  message: z.string().trim().max(1000).optional(),
});
type Errors = Partial<Record<keyof z.infer<typeof contactSchema>, string>>;

export function Contact() {
  const [errors, setErrors] = useState<Errors>({});

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const parsed = contactSchema.safeParse(Object.fromEntries(new FormData(form)));
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    const v = parsed.data;
    const message = buildWhatsAppMessage("I have an enquiry.", {
      Name: v.name,
      Phone: v.phone,
      Email: v.email,
      "Interested in": v.interest,
      Message: v.message,
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    toast.success("Thank you!", { description: "Send the WhatsApp message and we'll get back to you soon." });
    form.reset();
  }

  return (
    <section id="contact" className="section bg-cream">
      <div className="container-site">
        <SectionHeading
          eyebrow="Contact & Enquiries"
          title="Begin your journey with us"
          description="Have a question or ready to start? Send us a message and we'll reply personally."
        />

        <div className="mt-14 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <form
              onSubmit={handleSubmit}
              noValidate
              className="grid gap-5 rounded-[1.75rem] bg-sand/60 p-6 shadow-soft sm:grid-cols-2 sm:p-9"
            >
              <Field label="Name" error={errors.name}>
                <input name="name" autoComplete="name" placeholder="Your full name" className={fieldClass} />
              </Field>
              <Field label="Phone" error={errors.phone}>
                <input name="phone" type="tel" autoComplete="tel" placeholder="+91" className={fieldClass} />
              </Field>
              <Field label="Email" error={errors.email}>
                <input name="email" type="email" autoComplete="email" placeholder="you@email.com" className={fieldClass} />
              </Field>
              <Field label="Interested in" error={errors.interest}>
                <select name="interest" defaultValue="" className={fieldClass}>
                  <option value="" disabled>
                    Select an option
                  </option>
                  {classTypes.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              </Field>
              <Field label="Message" error={errors.message} className="sm:col-span-2">
                <textarea
                  name="message"
                  rows={5}
                  placeholder="Tell us about your goals or questions"
                  className={`${fieldClass} h-auto resize-none py-3`}
                />
              </Field>
              <div className="flex flex-wrap gap-3 sm:col-span-2">
                <Button type="submit" variant="brand" size="pillLg">
                  <Send /> Submit
                </Button>
                <Button asChild variant="whatsapp" size="pillLg">
                  <a
                    href={whatsappUrl("Namaste! I'd like to enquire about Yogatapashakti classes.")}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <WhatsAppIcon /> WhatsApp us
                  </a>
                </Button>
              </div>
            </form>
          </Reveal>

          <Reveal delay={120} className="flex flex-col gap-6">
            <div className="rounded-[1.75rem] bg-brown p-7 text-cream shadow-lift sm:p-9">
              <ul className="space-y-5">
                <InfoRow icon={<Phone className="h-5 w-5" />} label="Phone">
                  <a href={contact.phoneHref} className="hover:text-gold">
                    {contact.phoneDisplay}
                  </a>
                </InfoRow>
                <InfoRow icon={<Mail className="h-5 w-5" />} label="Email">
                  <a href={`mailto:${contact.email}`} className="break-all hover:text-gold">
                    {contact.email}
                  </a>
                </InfoRow>
                <InfoRow icon={<MapPin className="h-5 w-5" />} label="Address">
                  {contact.address}
                </InfoRow>
                <InfoRow icon={<Clock className="h-5 w-5" />} label="Timings">
                  {contact.timings.map((t) => (
                    <span key={t} className="block">
                      {t}
                    </span>
                  ))}
                </InfoRow>
              </ul>
              <div className="mt-7 border-t border-cream/15 pt-6">
                <Socials tone="cream" />
              </div>
            </div>
            <div className="min-h-64 flex-1 overflow-hidden rounded-[1.75rem] shadow-soft">
              <iframe
                title="Yogatapashakti studio location"
                src={`https://www.google.com/maps?q=${encodeURIComponent(contact.mapQuery)}&output=embed`}
                className="h-full min-h-64 w-full border-0 grayscale-[0.4] sepia-[0.25]"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              />
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function Field({
  label,
  error,
  className,
  children,
}: {
  label: string;
  error?: string | undefined;
  className?: string;
  children: ReactNode;
}) {
  return (
    <label className={className}>
      <span className={labelClass}>{label}</span>
      {children}
      {error && <span className={errorClass}>{error}</span>}
    </label>
  );
}

function InfoRow({ icon, label, children }: { icon: ReactNode; label: string; children: ReactNode }) {
  return (
    <li className="flex gap-4">
      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-cream/10 text-gold">{icon}</span>
      <span className="min-w-0">
        <span className="block text-xs uppercase tracking-[0.18em] text-sand/80">{label}</span>
        <span className="mt-1 block text-[0.95rem] text-cream">{children}</span>
      </span>
    </li>
  );
}
