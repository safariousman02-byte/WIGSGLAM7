import wig5 from "../assets/wig5.png";
import wig6 from "../assets/wig6.png";
import wig7 from "../assets/wig7.png";

export default function Gallery() {
  return (
    <section id="gallery" className="py-24 md:py-40 px-6 max-w-6xl mx-auto">
      <h2 className="font-serif text-4xl md:text-5xl text-center mb-16 text-burgundy">
        The Transformation
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[wig5, wig6, wig7].map((img, i) => (
          <div key={i} className="rounded-3xl overflow-hidden h-[400px]">
            <img
              src={img}
              alt="Client transformation"
              className="w-full h-full object-cover hover:scale-110 transition-transform duration-700"
            />
          </div>
        ))}
      </div>
    </section>
  );
}
