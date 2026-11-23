import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/content/site";
import { cn } from "@/lib/utils";
import { Logo } from "./Logo";
import { BookTrialButton } from "./booking";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [active, setActive] = useState<string>("home");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = navLinks
      .map((l) => document.getElementById(l.id))
      .filter((el): el is HTMLElement => Boolean(el));
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-45% 0px -50% 0px" },
    );
    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const solid = scrolled || menuOpen;

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 transition-all duration-500",
        solid ? "bg-cream/95 shadow-soft backdrop-blur-md" : "bg-transparent",
      )}
    >
      <nav
        aria-label="Main"
        className="container-site grid h-18 grid-cols-[minmax(0,1fr)_auto] items-center gap-4 py-3 xl:flex xl:justify-between"
      >
        <a href="#home" className="min-w-0" onClick={() => setMenuOpen(false)} aria-label="Yogatapashakti home">
          <Logo tone={solid ? "brown" : "cream"} />
        </a>

        <ul className="hidden items-center gap-6 xl:flex">
          {navLinks.map((link) => (
            <li key={link.id}>
              <a
                href={`#${link.id}`}
                className={cn(
                  "relative text-[0.8rem] font-medium tracking-wide transition-colors after:absolute after:-bottom-1.5 after:left-0 after:h-px after:bg-gold after:transition-all after:duration-300",
                  solid ? "text-brown hover:text-gold" : "text-cream/90 hover:text-cream",
                  active === link.id ? "after:w-full" : "after:w-0 hover:after:w-full",
                )}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-3">
          <BookTrialButton size="pill" className="hidden sm:inline-flex" />
          <button
            type="button"
            onClick={() => setMenuOpen((v) => !v)}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            className={cn(
              "grid h-11 w-11 place-items-center rounded-full border transition-colors xl:hidden",
              solid ? "border-brown/20 text-brown" : "border-cream/40 text-cream",
            )}
          >
            {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      <div
        id="mobile-menu"
        className={cn(
          "fixed inset-x-0 bottom-0 top-[4.5rem] overflow-y-auto bg-cream transition-all duration-500 xl:hidden",
          menuOpen ? "visible opacity-100" : "invisible -translate-y-2 opacity-0",
        )}
      >
        <ul className="container-site flex flex-col py-6">
          {navLinks.map((link, i) => (
            <li key={link.id} className="border-b border-sand">
              <a
                href={`#${link.id}`}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between py-4 font-serif text-2xl text-brown"
              >
                {link.label}
                <span className="font-display text-xs tracking-[0.2em] text-gold">0{i + 1}</span>
              </a>
            </li>
          ))}
        </ul>
        <div className="container-site pb-10" onClick={() => setMenuOpen(false)}>
          <BookTrialButton className="w-full" />
        </div>
      </div>
    </header>
  );
}
