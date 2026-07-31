import Navbar from "../components/Navbar";
import HeroSection from "../sections/HeroSection";
import FeaturesSection from "../sections/FeaturesSection";
import AboutSection from "../sections/AboutSection";
import ServicesSection from "../sections/ServicesSection";
import StatisticsSection from "../sections/StatisticsSection";
import TestimonialsSection from "../sections/TestimonialsSection";
import FaqSection from "../sections/FaqSection";
import ContactSection from "../sections/ContactSection";
import Footer from "../sections/Footer";

/**
 * LandingPage assembles all public-facing landing sections.
 * Each section is independently animated and accessible.
 */
export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-slate-950">
      <Navbar />
      <main id="main-content">
        <HeroSection />
        <FeaturesSection />
        <AboutSection />
        <ServicesSection />
        <StatisticsSection />
        <TestimonialsSection />
        <FaqSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}
