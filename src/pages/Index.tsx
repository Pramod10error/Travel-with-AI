import Navbar from "@/components/Navbar";
import HeroSection from "@/components/sections/HeroSection";
import WhyChooseUsSection from "@/components/sections/WhyChooseUsSection";
import FeaturesSection from "@/components/sections/FeaturesSection";
import ExploreSection from "@/components/sections/ExploreSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import AboutSection from "@/components/sections/AboutSection";
import CTASection from "@/components/sections/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <div className="min-h-screen bg-background">
    <Navbar />
    <HeroSection />
    <WhyChooseUsSection />
    <FeaturesSection />
    <ExploreSection />
    <TestimonialsSection />
    <AboutSection />
    <CTASection />
    <Footer />
  </div>
);

export default Index;
