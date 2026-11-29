export default function Footer() {
  return (
    <footer className="bg-[#2A2A2A] text-[#FAF5EF] pt-20 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}
        <div className="space-y-4">
          <h2 className="font-serif text-3xl text-[#C9A66B]">wigsglam7</h2>
          <p className="text-sm text-gray-400">
            Premium wigs & flawless installations in Douala.
          </p>
        </div>

        {/* Links */}
        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Explore
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <a href="#collection" className="hover:text-white transition">
                Collection
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white transition">
                Services
              </a>
            </li>
            <li>
              <a href="#gallery" className="hover:text-white transition">
                Gallery
              </a>
            </li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Support
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>
              <a href="#" className="hover:text-white transition">
                FAQ
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Privacy Policy
              </a>
            </li>
            <li>
              <a href="#" className="hover:text-white transition">
                Terms of Service
              </a>
            </li>
          </ul>
        </div>

        {/* Contact */}
        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Contact
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Douala, Cameroon</li>
            <li>+237 656 70 98 44</li>
            <li>safariousman02@gmail.com</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Shop
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Haire Clipper</li>
            <li>Hair steamer</li>
            <li>Hair Roller</li>
            <li>Diffuser</li>
            <li>Hot Air Brush</li>
            <li>Hair Straightening Comb</li>
          </ul>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="max-w-6xl mx-auto border-t border-gray-700 pt-8 text-center text-xs text-gray-500">
        © 2026 wigsglam7. All rights reserved.
      </div>
    </footer>
  );
}
