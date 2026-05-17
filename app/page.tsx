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

export default function Home() {
  return (
    <main className="relative min-h-screen">
      <LoadingScreen />
      <GrainOverlay />
      <Particles />
      <CustomCursor />
      <Navbar />
      <Hero />
      <Services />
      <Portfolio />
      <WhyUs />
      <CTA />
      <Contact />
      <Footer />
    </main>
  );
}
