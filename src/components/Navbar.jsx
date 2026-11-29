// Glassmorphism Navbar
export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 px-6 py-4">
      {/* Glass effect container */}
      <div className="max-w-6xl mx-auto flex justify-between items-center bg-white/10 backdrop-blur-xl border border-white/20 rounded-full px-6 py-3 shadow-[0_20px_60px_rgba(91,16,48,0.15)]">
        <h1 className="font-serif text-2xl font-bold text-burgundy">
          NICE BUEATY
        </h1>
        <div className="hidden md:flex gap-8 font-medium text-sm">
          <a href="#collection" className="hover:text-burgundy transition">
            Collection
          </a>
          <a href="#services" className="hover:text-burgundy transition">
            Services
          </a>
          <a href="#gallery" className="hover:text-burgundy transition">
            Gallery
          </a>
        </div>
        <a
          href="#booking"
          className="bg-burgundy text-cream px-6 py-2 rounded-full text-sm hover:scale-105 transition-transform duration-300"
        >
          Book Now
        </a>
      </div>
    </nav>
  );
}
