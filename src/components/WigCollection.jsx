import { useEffect, useRef } from "react";
import gsap from "gsap";
import wig2 from "../assets/wig2.jpg";
import wig3 from "../assets/wig3.jpg";
import wig4 from "../assets/wig4.jpg";

const wigs = [
  { id: 1, name: "The Signature Straight", price: "20,000 FRS", img: wig2 },
  { id: 2, name: "Ocean Waves", price: "25,000 FRS", img: wig3 },
  { id: 3, name: "Natural Curls", price: "22,000 FRS", img: wig4 },
];

export default function WigCollection() {
  const containerRef = useRef(null);

  useEffect(() => {
    // Staggered reveal animation
    gsap.from(".wig-card", {
      y: 50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: { trigger: containerRef.current, start: "top 80%" },
    });
  }, []);

  return (
    <section id="collection" ref={containerRef} className="py-24 md:py-40 px-6">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16 text-burgundy">
          Our Collection
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {wigs.map((wig) => (
            <div
              key={wig.id}
              className="wig-card group bg-white/30 backdrop-blur-xl border border-white/20 p-4 rounded-3xl shadow-[0_20px_60px_rgba(91,16,48,0.15)] hover:-translate-y-2 transition-transform duration-300"
            >
              <div className="overflow-hidden rounded-2xl mb-4 h-80">
                <img
                  src={wig.img}
                  alt={wig.name}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <h3 className="font-serif text-xl mb-1">{wig.name}</h3>
              <p className="text-gold font-bold mb-4">{wig.price}</p>
              <a
                href="https://wa.me/656709844"
                target="_blank"
                rel="noreferrer"
                className="block text-center w-full bg-charcoal text-cream py-3 rounded-xl hover:bg-burgundy transition-colors"
              >
                Order on WhatsApp
              </a>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
