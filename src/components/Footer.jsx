export default function Footer() {
  return (
    <footer className="bg-charcoal text-cream py-12 px-6 text-center">
      <h2 className="font-serif text-3xl text-gold mb-6">wigsglam7</h2>
      <div className="flex justify-center gap-6 mb-8 text-sm">
        <a href="#" className="hover:text-gold transition-colors">
          Instagram
        </a>
        <a href="#" className="hover:text-gold transition-colors">
          TikTok
        </a>
      </div>
      <p className="text-cream/50 text-xs">
        © {new Date().getFullYear()} wigsglam7. All rights reserved. <br />{" "}
        Douala, Cameroon.
      </p>
    </footer>
  );
}
