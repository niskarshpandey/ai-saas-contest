import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { Features } from "@/components/Features";
import { Pricing } from "@/components/Pricing";
import { Testimonials } from "@/components/Testimonials";
import { CTA } from "@/components/CTA";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Content Area */}
      <main className="flex-1">
        {/* Hero Section with animated SVG flow */}
        <Hero />

        {/* Dynamic Bento Grid & Mobile Accordion Features */}
        <Features />

        {/* Re-render optimized multi-currency pricing matrix */}
        <Pricing />

        {/* Metrics and Testimonials grid */}
        <Testimonials />

        {/* Call to Action signup card */}
        <CTA />
      </main>

      {/* Corporate footer links and status widget */}
      <Footer />
    </>
  );
}
