import { createContext, useCallback, useContext, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { z } from "zod";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { classTypes, preferredTimes } from "@/content/site";
import { buildWhatsAppMessage, whatsappUrl } from "@/lib/whatsapp";
import { cn } from "@/lib/utils";
import { errorClass, fieldClass, labelClass } from "./form-styles";
import { WhatsAppIcon } from "./icons";

type BookingContextValue = { openBooking: (classType?: string) => void };
const BookingContext = createContext<BookingContextValue | null>(null);

export function useBooking() {
  const ctx = useContext(BookingContext);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}

const bookingSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(80),
  phone: z
    .string()
    .trim()
    .regex(/^[+\d][\d\s-]{7,15}$/, "Please enter a valid phone number"),
  email: z.string().trim().email("Please enter a valid email").max(120),
  time: z.string().min(1, "Choose a preferred time"),
  classType: z.string().min(1, "Choose a class type"),
});

type Errors = Partial<Record<keyof z.infer<typeof bookingSchema>, string>>;

export function BookingProvider({ children }: { children: ReactNode }) {
  const [open, setOpen] = useState(false);
  const [presetClass, setPresetClass] = useState<string>("");
  const [errors, setErrors] = useState<Errors>({});

  const openBooking = useCallback((classType?: string) => {
    setPresetClass(classType ?? "");
    setErrors({});
    setOpen(true);
  }, []);

  const value = useMemo(() => ({ openBooking }), [openBooking]);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    const parsed = bookingSchema.safeParse(data);
    if (!parsed.success) {
      const next: Errors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof Errors;
        next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    const v = parsed.data;
    const message = buildWhatsAppMessage("I'd like to book a trial session.", {
      Name: v.name,
      Phone: v.phone,
      Email: v.email,
      "Preferred time": v.time,
      "Class type": v.classType,
    });
    window.open(whatsappUrl(message), "_blank", "noopener,noreferrer");
    toast.success("Almost done!", { description: "Send the WhatsApp message to confirm your trial session." });
    setOpen(false);
  }

  return (
    <BookingContext.Provider value={value}>
      {children}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-h-[92vh] overflow-y-auto rounded-3xl border-sand bg-cream p-6 sm:max-w-lg sm:p-8">
          <DialogHeader className="text-left">
            <p className="eyebrow">Your first step</p>
            <DialogTitle className="section-title text-3xl text-brown">Book a Trial Session</DialogTitle>
            <DialogDescription className="text-muted-foreground">
              Share your details and we'll confirm your slot on WhatsApp.
            </DialogDescription>
          </DialogHeader>
          <form key={presetClass + String(open)} onSubmit={handleSubmit} noValidate className="mt-2 grid gap-4">
            <Field label="Name" error={errors.name}>
              <input name="name" autoComplete="name" className={fieldClass} placeholder="Your full name" />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field label="Phone" error={errors.phone}>
                <input name="phone" type="tel" autoComplete="tel" className={fieldClass} placeholder="+91" />
              </Field>
              <Field label="Email" error={errors.email}>
                <input name="email" type="email" autoComplete="email" className={fieldClass} placeholder="you@email.com" />
              </Field>
            </div>
            <Field label="Preferred time" error={errors.time}>
              <select name="time" defaultValue="" className={fieldClass}>
                <option value="" disabled>
                  Select a time
                </option>
                {preferredTimes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Class type" error={errors.classType}>
              <select name="classType" defaultValue={presetClass} className={fieldClass}>
                <option value="" disabled>
                  Select a class type
                </option>
                {classTypes.map((t) => (
                  <option key={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Button type="submit" variant="brand" size="pillLg" className="mt-2 w-full">
              <WhatsAppIcon className="h-4 w-4" /> Request my trial session
            </Button>
          </form>
        </DialogContent>
      </Dialog>
    </BookingContext.Provider>
  );
}

function Field({ label, error, children }: { label: string; error?: string | undefined; children: ReactNode }) {
  return (
    <label className={cn("block")}>
      <span className={labelClass}>{label}</span>
      {children}
      {error && <span className={errorClass}>{error}</span>}
    </label>
  );
}

export function BookTrialButton({
  className,
  variant = "brand",
  size = "pillLg",
  classType,
  label = "Book a Trial Session",
}: {
  className?: string;
  variant?: "brand" | "cream" | "brandOutline" | "creamOutline";
  size?: "pill" | "pillLg";
  classType?: string | undefined;
  label?: string;
}) {
  const { openBooking } = useBooking();
  return (
    <Button type="button" variant={variant} size={size} className={className} onClick={() => openBooking(classType)}>
      {label}
    </Button>
  );
}
