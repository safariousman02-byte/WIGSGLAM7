import { useEffect, useRef } from "react";
import gsap from "gsap";

const services = [
  {
    title: "Wig Installation",
    price: "5,000 FRS",
    desc: "Flawless, secure fitting for a natural look.",
  },
  {
    title: "Styling & Customization",
    price: "10,000 FRS",
    desc: "Cutting, coloring, and customizing your unit.",
  },
  {
    title: "Wig Sales",
    price: "From 20,000 FRS",
    desc: "Premium quality, hand-selected wigs.",
  },
  {
    title: "Braiding & Protective Styles",
    price: "From 15,000 FRS",
    desc: "Expert braids, twists, and protective styling for natural hair.",
  },
  {
    title: "Hair Tool Sales",
    price: "Varies",
    desc: "Premium hair dryers, flat irons, curling irons, clippers, and steamers.",
  },
  {
    title: "Makeup Artistry",
    price: "15,000 FRS",
    desc: "Flawless makeup application for weddings, events, and photoshoots.",
  },
];

export default function Services() {
  const ref = useRef(null);

  useEffect(() => {
    gsap.from(".service-item", {
      x: -50,
      opacity: 0,
      duration: 0.8,
      stagger: 0.2,
      scrollTrigger: { trigger: ref.current, start: "top 80%" },
    });
  }, []);

  return (
    <section
      id="services"
      ref={ref}
      className="py-24 bg-burgundy text-cream relative"
    >
      <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/stardust.png')] opacity-10"></div>
      <div className="max-w-4xl mx-auto px-6 relative z-10">
        <h2 className="font-serif text-4xl md:text-5xl text-center mb-16 text-gold">
          Our Services
        </h2>
        <div className="space-y-6">
          {services.map((s, i) => (
            <div
              key={i}
              className="service-item flex flex-col md:flex-row justify-between items-center p-6 border-b border-white/20 last:border-0 hover:bg-white/5 transition-colors rounded-xl"
            >
              <div className="text-center md:text-left mb-4 md:mb-0">
                <h3 className="text-2xl font-serif">{s.title}</h3>
                <p className="text-cream/70 text-sm mt-1">{s.desc}</p>
              </div>
              <span className="text-xl font-bold text-gold">{s.price}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
