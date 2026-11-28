export default function Testimonials() {
  return (
    <section className="py-24 px-6 relative">
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-gold/20 rounded-full blur-3xl -z-10"></div>
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="font-serif text-4xl md:text-5xl mb-16 text-burgundy">
          Client Love
        </h2>
        <div className="bg-white/10 backdrop-blur-xl border border-white/20 p-10 md:p-16 rounded-3xl shadow-[0_20px_60px_rgba(91,16,48,0.15)]">
          <p className="text-2xl md:text-3xl font-serif italic leading-relaxed mb-8">
            "Absolutely stunning work! The installation was flawless and my wig
            looks incredibly natural. I felt like a queen."
          </p>
          <p className="font-bold text-gold tracking-widest uppercase text-sm">
            — Sarah M.
          </p>
        </div>
      </div>
    </section>
  );
}
