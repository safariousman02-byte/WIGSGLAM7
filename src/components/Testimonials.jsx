import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Star, Smartphone } from "lucide-react";

// Import your 6 client images here (Replace with your actual image paths)
// import client1 from '../assets/client1.jpg';
// ...
// Note: I am using placeholders below so the code works immediately.

gsap.registerPlugin(ScrollTrigger);

// 1. DATA: Testimonials Array
const testimonials = [
  {
    id: 1,
    name: "Sarah M.",
    city: "Douala",
    quote:
      "Absolutely stunning work! The installation was flawless and my wig looks incredibly natural.",
    img: "https://i.pravatar.cc/150?img=1",
  },
  {
    id: 2,
    name: "Amina K.",
    city: "Yaoundé",
    quote:
      "I felt like a queen. The styling is perfect and it lasted so long. Highly recommend!",
    img: "https://i.pravatar.cc/150?img=5",
  },
  {
    id: 3,
    name: "Chloe T.",
    city: "Bafoussam",
    quote:
      "Best wig I've ever bought. The lace melts perfectly. NICEBEAUTY237 is the best.",
    img: "https://i.pravatar.cc/150?img=9",
  },
  {
    id: 4,
    name: "Nadia B.",
    city: "Douala",
    quote:
      "So professional! She took her time to customize the wig exactly to my face shape.",
    img: "https://i.pravatar.cc/150?img=10",
  },
  {
    id: 5,
    name: "Grace E.",
    city: "Kribi",
    quote:
      "The customer service is amazing. My order arrived quickly and the quality is top tier.",
    img: "https://i.pravatar.cc/150?img=20",
  },
  {
    id: 6,
    name: "Fatou D.",
    city: "Buea",
    quote:
      "I get compliments everywhere I go. This is my new go-to spot for everything hair.",
    img: "https://i.pravatar.cc/150?img=25",
  },
];

// 2. COMPONENT: Count-Up Animation for Stats
const CountUp = ({ end, suffix = "", duration = 2 }) => {
  const nodeRef = useRef(null);

  useEffect(() => {
    const node = nodeRef.current;
    // Only animate if the user doesn't prefer reduced motion
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      node.innerText = end + suffix;
      return;
    }

    let obj = { val: 0 };
    gsap.to(obj, {
      val: end,
      duration: duration,
      ease: "power2.out",
      scrollTrigger: { trigger: node, start: "top 90%" },
      onUpdate: () => {
        node.innerText = Math.ceil(obj.val) + suffix;
      },
    });
  }, [end, suffix, duration]);

  return <span ref={nodeRef}>0{suffix}</span>;
};

export default function Testimonials() {
  const sectionRef = useRef(null);
  const carouselRef = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  // 3. EFFECT: GSAP Reveal & Auto-Slide Carousel
  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (prefersReducedMotion) return;

    // Reveal Animation on Scroll
    const ctx = gsap.context(() => {
      gsap.from(".reveal-up", {
        y: 50,
        opacity: 0,
        duration: 1,
        stagger: 0.2,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  // Handle the auto-sliding carousel (Pause on hover)
  useEffect(() => {
    if (
      isHovered ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;

    // Auto-scroll every 3 seconds
    const interval = setInterval(() => {
      if (carouselRef.current) {
        const { scrollLeft, clientWidth, scrollWidth } = carouselRef.current;
        // If we reach the end, scroll back to start, otherwise scroll right
        if (scrollLeft + clientWidth >= scrollWidth - 10) {
          carouselRef.current.scrollTo({ left: 0, behavior: "smooth" });
        } else {
          carouselRef.current.scrollBy({ left: 320, behavior: "smooth" });
        }
      }
    }, 3000);

    return () => clearInterval(interval);
  }, [isHovered]);

  return (
    <section
      ref={sectionRef}
      className="py-24 md:py-32 bg-[#FAF5EF] overflow-hidden relative"
    >
      {/* Background Blob */}
      <div className="absolute top-1/4 right-0 w-96 h-96 bg-[#C9A66B]/10 rounded-full blur-3xl -z-10"></div>

      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16 reveal-up">
          <h2 className="font-serif text-4xl md:text-5xl text-[#5B1030] mb-3">
            Loved by Our Queens
          </h2>
          <p className="text-[#C9A66B] font-medium tracking-widest uppercase text-sm">
            Thank you for trusting us
          </p>
        </div>

        {/* Stats Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-20 text-center reveal-up">
          <div>
            <h3 className="font-serif text-5xl text-[#5B1030] mb-2">
              <CountUp end={100} suffix="+" />
            </h3>
            <p className="text-[#2A2A2A]/70 text-sm font-medium">
              Happy Clients
            </p>
          </div>
          <div>
            <h3 className="font-serif text-5xl text-[#5B1030] mb-2">
              <CountUp end={4.5} suffix="★" />
            </h3>
            <p className="text-[#2A2A2A]/70 text-sm font-medium">
              Average Rating
            </p>
          </div>
          <div>
            <h3 className="font-serif text-5xl text-[#5B1030] mb-2">
              <CountUp end={99.5} suffix="%" />
            </h3>
            <p className="text-[#2A2A2A]/70 text-sm font-medium">
              Natural Look
            </p>
          </div>
        </div>

        {/* Carousel */}
        {/* overflow-x-auto with hidden scrollbar for swipe support */}
        <div
          ref={carouselRef}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
          className="flex gap-6 overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-10 reveal-up"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {testimonials.map((t) => (
            <div
              key={t.id}
              className="snap-center shrink-0 w-[300px] md:w-[350px] bg-white/40 backdrop-blur-xl border border-white/30 rounded-3xl p-6 shadow-[0_20px_40px_rgba(91,16,48,0.08)] hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(91,16,48,0.15)] transition-all duration-300"
            >
              <div className="flex items-center gap-4 mb-4">
                <img
                  src={t.img}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#C9A66B]"
                />
                <div>
                  <h4 className="font-bold text-[#2A2A2A] text-sm">{t.name}</h4>
                  <p className="text-xs text-gray-500">{t.city}</p>
                </div>
              </div>

              <div className="flex gap-1 mb-3 text-[#C9A66B]">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} size={14} fill="currentColor" />
                ))}
              </div>

              <p className="text-[#2A2A2A]/80 italic text-sm leading-relaxed">
                "{t.quote}"
              </p>
            </div>
          ))}
        </div>

        {/* WhatsApp Phone Mockups */}
        <div className="flex justify-center gap-6 mt-16 reveal-up">
          {[1, 2, 3].map((i) => (
            <div
              key={i}
              className="relative w-32 md:w-48 h-64 md:h-96 bg-white rounded-3xl border-8 border-gray-900 shadow-2xl overflow-hidden animate-float"
              style={{ animationDelay: `${i * 0.2}s` }}
            >
              {/* Notch */}
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-16 h-4 bg-gray-900 rounded-b-xl z-10"></div>
              {/* Screenshot Placeholder */}
              <div className="w-full h-full bg-[#e5ddd5] flex flex-col p-2">
                <div className="text-[10px] text-gray-500 mb-2 text-center">
                  WhatsApp
                </div>
                <div className="bg-white p-2 rounded-lg rounded-tl-none shadow-sm text-[8px] md:text-xs w-3/4 mb-2">
                  Hi! Is this wig still available? 😍
                </div>
                <div className="bg-[#dcf8c6] p-2 rounded-lg rounded-tr-none shadow-sm text-[8px] md:text-xs w-3/4 self-end">
                  Yes it is! We can install it for you this weekend. ✨
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Custom CSS for Float Animation and Hidden Scrollbar */}
      <style jsx>{`
        .hide-scrollbar::-webkit-scrollbar {
          display: none;
        }
        @keyframes float {
          0%,
          99% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-10px);
          }
        }
        .animate-float {
          animation: float 4s ease-in-out infinite;
        }
      `}</style>
    </section>
  );
}
