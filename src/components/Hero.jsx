import { useEffect, useRef } from "react";
import gsap from "gsap";
import heroImg from "../assets/wig1.png"; // Replace with your main hero image

export default function Hero() {
  const heroRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    // Parallax effect on image
    gsap.to(imgRef.current, {
      yPercent: 20,
      ease: "none",
      scrollTrigger: {
        trigger: heroRef.current,
        start: "top top",
        end: "bottom top",
        scrub: true,
      },
    });
  }, []);

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center pt-20"
    >
      {/* Background Blobs */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-burgundy/20 rounded-full blur-3xl -z-10"></div>
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-gold/20 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-6xl mx-auto px-6 grid md:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <h2 className="font-serif text-6xl md:text-8xl leading-tight text-burgundy">
            Luxury <br /> <span className="italic text-gold">Hair</span>{" "}
            Artistry.
          </h2>
          <p className="text-lg md:text-xl max-w-md text-charcoal/80">
            Premium wigs, flawless installations, and bespoke styling tailored
            for you.
          </p>
          <a
            href="#collection"
            className="inline-block bg-burgundy text-cream px-8 py-4 rounded-full hover:bg-opacity-90 hover:scale-105 transition-all shadow-[0_20px_40px_rgba(91,16,48,0.3)]"
          >
            Explore Collection
          </a>
        </div>
        <div className="relative h-[600px] w-full rounded-3xl overflow-hidden shadow-[0_20px_60px_rgba(91,16,48,0.15)]">
          <img
            ref={imgRef}
            src={heroImg}
            alt="Luxury Wig"
            className="w-full h-full object-cover scale-110"
          />
        </div>
      </div>
    </section>
  );
}
