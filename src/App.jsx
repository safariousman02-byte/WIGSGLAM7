import { useEffect } from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Import your sections
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import WigCollection from "./components/WigCollection";
import Services from "./components/Services";
import Gallery from "./components/Gallery";
import Testimonials from "./components/Testimonials";
import Booking from "./components/Booking";
import Footer from "./components/Footer";

gsap.registerPlugin(ScrollTrigger);

export default function App() {
  // Setup Lenis smooth scrolling
  useEffect(() => {
    const lenis = new Lenis();
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add((time) => {
      lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);
    return () => lenis.destroy();
  }, []);

  return (
    <div className="bg-[#FAF5EF] text-[#2A2A2A] font-sans overflow-hidden">
      <Navbar />
      <Hero />
      <WigCollection />
      <Services />
      <Gallery />
      <Testimonials />
      <Booking />
      <Footer />
    </div>
  );
}
