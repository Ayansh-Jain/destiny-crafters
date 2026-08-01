import Navbar from '../components/Navbar'
import HeroSection from '../components/HeroSection'
import TrustStrip from '../components/TrustStrip'
import ProblemsSection from '../components/ProblemsSection'
import ServicesSection from '../components/ServicesSection'
import WhyChooseUs from '../components/WhyChooseUs'
import BenefitsSection from '../components/BenefitsSection'
import ProcessSection from '../components/ProcessSection'
import StatsSection from '../components/StatsSection'
import TestimonialsSection from '../components/TestimonialsSection'
import AboutSection from '../components/AboutSection'
import GallerySection from '../components/GallerySection'
import FAQSection from '../components/FAQSection'
import FinalCTA from '../components/FinalCTA'
import Footer from '../components/Footer'
import FloatingWidgets from '../components/FloatingWidgets'
import StickyTimerBar from '../components/StickyTimerBar'

export default function HomePage() {
  return (
    <>
     
      <HeroSection />
      <TrustStrip />
      <ProblemsSection />
      <ServicesSection />
      <WhyChooseUs />
      <BenefitsSection />
      <ProcessSection />
      <StatsSection />
      <TestimonialsSection />
      <AboutSection />
      <GallerySection />
      <FAQSection />
      <FinalCTA />
      <Footer />
       <StickyTimerBar />
    
    </>
  )
}
