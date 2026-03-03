import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import MenuSection from "@/components/MenuSection";
import CustomCakesSection from "@/components/CustomCakesSection";
import ReviewsSection from "@/components/ReviewsSection";
import LocationSection from "@/components/LocationSection";
import AboutSection from "@/components/AboutSection";
import CTASection from "@/components/CTASection";
import Footer from "@/components/Footer";

const Index = () => (
  <>
    <Navbar />
    <main>
      <HeroSection />
      <MenuSection />
      <CustomCakesSection />
      <ReviewsSection />
      <LocationSection />
      <AboutSection />
      <CTASection />
    </main>
    <Footer />
  </>
);

export default Index;
