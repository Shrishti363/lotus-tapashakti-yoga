import { createFileRoute } from "@tanstack/react-router";
import { About } from "@/components/site/About";
import { BookingProvider } from "@/components/site/booking";
import { Contact } from "@/components/site/Contact";
import { Corporate } from "@/components/site/Corporate";
import { Experience } from "@/components/site/Experience";
import { Faqs } from "@/components/site/Faqs";
import { Footer } from "@/components/site/Footer";
import { Hero } from "@/components/site/Hero";
import { Navbar } from "@/components/site/Navbar";
import { Offerings } from "@/components/site/Offerings";
import { Schedule } from "@/components/site/Schedule";
import { Testimonials } from "@/components/site/Testimonials";

const title = "Yogatapashakti | Hatha Yoga & Pranayama Classes in India";
const description =
  "Authentic Hatha Yoga & Pranayama with Shweta Ramchandra Pagare. Online classes, personal & group sessions, and school & corporate workshops. Book a trial session.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      {
        name: "keywords",
        content: "hatha yoga, pranayama, yoga classes india, online yoga, corporate yoga, school yoga, yogatapashakti",
      },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: title },
      { name: "twitter:description", content: description },
    ],
  }),
  component: Index,
});

function Index() {
  return (
    <BookingProvider>
      <Navbar />
      <main>
        <Hero />
        <About />
        <Offerings />
        <Experience />
        <Schedule />
        <Corporate />
        <Testimonials />
        <Faqs />
        <Contact />
      </main>
      <Footer />
    </BookingProvider>
  );
}
