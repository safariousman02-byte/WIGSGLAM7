export default function Footer() {
  return (
    <footer className="bg-[#2A2A2A] text-[#FAF5EF] pt-20 pb-8 px-6">
      <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        {/* Brand */}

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

        {/* Contact */}
        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Developers Contact
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Buea, Cameroon</li>
            <li>+237 656 70 98 44</li>
            <li>safariousman02@gmail.com</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            NICEBUEATY Contact
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Douala, Cameroon</li>
            <li>+237 686 815 320</li>
            <li>madeleinefogue5@gmail.com</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Open Days
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Monday</li>
            <li>Tuesday</li>
            <li>Wednesday</li>
            <li>Thursday</li>
            <li>Friday</li>
            <li>Saturday</li>
            <li>Sunday</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Working Places
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>Yaounde</li>
            <li>Douala</li>
            <li>Buea</li>
            <li>Bafoussam</li>
          </ul>
        </div>

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Social Media
          </h3>
          <ul className="space-y-2 text-sm text-gray-400">
            <li>FaceBook</li>
            <li>Instagram</li>
            <li>TikTok</li>
            <li>WhatsApp</li>
            <li>YouTube</li>
          </ul>
        </div>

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

        <div>
          <h3 className="font-bold text-[#C9A66B] mb-4 uppercase tracking-widest text-xs">
            Articles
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
        © 2026 NICEBEAUTY237. All rights reserved.
      </div>
    </footer>
  );
}
