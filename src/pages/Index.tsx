import Header from "../component/Header";
import HeroSection from "../component/HeroSection";
import AboutSection from "../component/About";
import TeamSection from "../component/Team";
import VisionSection from "../component/Vision";
import PortfolioSection from "../component/Portfolio";
import CEOSection from "../component/CeoSection";
import TestimonialsSection from "../component/Testimonial";
import BlogSection from "../component/Blog";
import ContactSection from "../component/Contact";
import Footer from "../component/Footer";
import FloatingLinkedIn from "../component/FloatingLinkden";

const Index = () => {
  return (
    <main className="w-full flex flex-col justify-center items-center">
      <Header />
      <HeroSection />
      <AboutSection />
      <TeamSection />
      <VisionSection />
      <PortfolioSection />
      <CEOSection />
      <TestimonialsSection />
      <BlogSection />
      <ContactSection />
      <Footer />
      <FloatingLinkedIn />
    </main>
  );
};

export default Index;