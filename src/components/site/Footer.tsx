import { Link } from "@tanstack/react-router";
import { Mail, Phone } from "lucide-react";
import { contact, navLinks, policyLinks } from "@/content/site";
import { Logo } from "./Logo";
import { Socials } from "./Socials";

export function Footer({ onHome = true }: { onHome?: boolean }) {
  const href = (id: string) => (onHome ? `#${id}` : `/#${id}`);
  return (
    <footer className="bg-brown-deep pt-16 text-cream">
      <div className="container-site grid gap-12 pb-12 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr]">
        <div>
          <Logo tone="cream" />
          <p className="mt-5 max-w-sm text-sm leading-relaxed text-cream/70">
            Authentic Hatha Yoga & Pranayama — where tradition meets transformation.
          </p>
          <div className="mt-6">
            <Socials tone="cream" />
          </div>
        </div>
        <nav aria-label="Footer">
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-sand">Quick links</h2>
          <ul className="mt-5 grid grid-cols-2 gap-x-6 gap-y-2.5 text-sm">
            {navLinks.map((l) => (
              <li key={l.id}>
                <a href={href(l.id)} className="text-cream/80 transition-colors hover:text-gold">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-xs uppercase tracking-[0.25em] text-sand">Get in touch</h2>
          <ul className="mt-5 space-y-3 text-sm">
            <li className="text-cream">{contact.instructor}</li>
            <li>
              <a href={contact.phoneHref} className="inline-flex items-center gap-2 text-cream/80 hover:text-gold">
                <Phone className="h-4 w-4 text-gold" /> {contact.phoneDisplay}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center gap-2 break-all text-cream/80 hover:text-gold"
              >
                <Mail className="h-4 w-4 shrink-0 text-gold" /> {contact.email}
              </a>
            </li>
          </ul>
        </div>
      </div>
      <div className="border-t border-cream/10">
        <div className="container-site flex flex-col gap-4 py-6 text-xs text-cream/60 md:flex-row md:items-center md:justify-between">
          <p>© 2026 Yogatapashakti™. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            {policyLinks.map((p) => (
              <li key={p.to}>
                <Link to={p.to} className="hover:text-gold">
                  {p.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </footer>
  );
}
