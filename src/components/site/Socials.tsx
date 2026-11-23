import { Facebook, Instagram, Youtube } from "lucide-react";
import { contact } from "@/content/site";
import { cn } from "@/lib/utils";

const items = [
  { href: contact.socials.instagram, label: "Instagram", Icon: Instagram },
  { href: contact.socials.facebook, label: "Facebook", Icon: Facebook },
  { href: contact.socials.youtube, label: "YouTube", Icon: Youtube },
];

export function Socials({ tone = "brown" }: { tone?: "brown" | "cream" }) {
  return (
    <ul className="flex items-center gap-3">
      {items.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Yogatapashakti on ${label}`}
            className={cn(
              "grid h-10 w-10 place-items-center rounded-full border transition-all duration-300 hover:-translate-y-0.5",
              tone === "cream"
                ? "border-cream/25 text-cream hover:border-gold hover:bg-gold"
                : "border-brown/20 text-brown hover:border-gold hover:bg-gold hover:text-cream-soft",
            )}
          >
            <Icon className="h-4 w-4" />
          </a>
        </li>
      ))}
    </ul>
  );
}
