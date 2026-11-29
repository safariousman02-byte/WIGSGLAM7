export default function Booking() {
  // Simple WhatsApp form submission
  const handleSubmit = (e) => {
    e.preventDefault();
    const name = e.target.name.value;
    const service = e.target.service.value;
    const text = `Hello wigsglam7! I'd like to book an appointment.%0A%0AName: ${name}%0AService: ${service}`;
    window.open(`https://wa.me/656709844?text=${text}`, "_blank");
  };

  return (
    <section id="booking" className="py-24 md:py-40 px-6">
      <div className="max-w-2xl mx-auto bg-white/20 backdrop-blur-xl border border-white/30 p-8 md:p-12 rounded-3xl shadow-[0_20px_60px_rgba(91,16,48,0.15)]">
        <h2 className="font-serif text-4xl text-center mb-8 text-burgundy">
          Book Your Appointment
        </h2>
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label className="block text-sm font-medium mb-2">Your Name</label>
            <input
              required
              name="name"
              type="text"
              className="w-full bg-white/50 border border-white/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-burgundy"
              placeholder="Enter your name"
            />
          </div>
          <div>
            <label className="block text-sm font-medium mb-2">
              Select Service
            </label>
            <select
              name="service"
              className="w-full bg-white/50 border border-white/50 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-burgundy"
            >
              <option>Wig Installation (5,000 FRS)</option>
              <option>Styling (10,000 FRS)</option>
              <option>Buy a Wig</option>
            </select>
          </div>
          <button
            type="submit"
            className="w-full bg-burgundy text-cream py-4 rounded-xl font-bold hover:scale-[1.02] transition-transform shadow-[0_10px_30px_rgba(91,16,48,0.3)]"
          >
            Send via WhatsApp
          </button>
        </form>
      </div>
    </section>
  );
}
