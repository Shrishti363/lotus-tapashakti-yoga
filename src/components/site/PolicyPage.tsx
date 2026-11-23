import { Link } from "@tanstack/react-router";
import { ArrowLeft } from "lucide-react";
import { Footer } from "./Footer";
import { Logo } from "./Logo";

export function PolicyPage({ title, sections }: { title: string; sections: { heading: string; body: string }[] }) {
  return (
    <div className="min-h-screen bg-cream">
      <header className="border-b border-sand">
        <div className="container-site flex h-18 items-center justify-between gap-4 py-3">
          <Link to="/" aria-label="Yogatapashakti home" className="min-w-0">
            <Logo />
          </Link>
          <Link to="/" className="inline-flex shrink-0 items-center gap-2 text-sm text-brown hover:text-gold">
            <ArrowLeft className="h-4 w-4" /> Back to home
          </Link>
        </div>
      </header>
      <main className="container-site max-w-3xl py-16 md:py-24">
        <p className="eyebrow">Policies</p>
        <h1 className="section-title mt-4 text-5xl text-brown">{title}</h1>
        <p className="mt-4 text-sm text-muted-foreground">Last updated: [date] · Placeholder text — please replace with your final policy.</p>
        <div className="mt-10 space-y-8">
          {sections.map((s) => (
            <section key={s.heading}>
              <h2 className="font-display text-sm uppercase tracking-[0.2em] text-brown">{s.heading}</h2>
              <p className="mt-3 leading-relaxed text-muted-foreground">{s.body}</p>
            </section>
          ))}
        </div>
      </main>
      <Footer onHome={false} />
    </div>
  );
}
