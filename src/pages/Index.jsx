import Hero from "@/components/Hero";
import CourtsSection from "@/components/CourtsSection";
import BookingSection from "@/components/BookingSection";
import FeaturesSection from "@/components/FeaturesSection";
import ContactSection from "@/components/ContactSection";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Hero />
      <CourtsSection />
      <BookingSection />
      <FeaturesSection />
      <ContactSection />
    </div>
  );
};

export default Index;
