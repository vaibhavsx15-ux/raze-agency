import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Portfolio from "@/components/Portfolio";
import WhyUs from "@/components/WhyUs";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import LoadingScreen from "@/components/LoadingScreen";
import CustomCursor from "@/components/CustomCursor";
import GrainOverlay from "@/components/GrainOverlay";
import Particles from "@/components/Particles";
import Chatbot from "@/components/chatbot";
import { getPortfolioData } from "@/lib/portfolio";

export default function Home() {
  const portfolioData = getPortfolioData();

  return (
    <main className="relative min-h-screen">
      <LoadingScreen />
      <GrainOverlay />
      <Particles />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio data={portfolioData} />
      <WhyUs />
      <CTA />
      <Contact />
      <Footer />
      <Chatbot />
    </main>
  );
}
