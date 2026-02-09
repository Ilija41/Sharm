import { Instagram, Facebook, Heart } from 'lucide-react';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-rose-950 text-white py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <h3 className="text-2xl mb-4">ŠARM</h3>
            <p className="text-rose-200 mb-4">
              Frizersko Kozmetički Salon
            </p>
            <p className="text-rose-200 text-sm">
              Vaša pouzdana destinacija za lepotu i blagostanje
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="mb-4">Brzi Linkovi</h4>
            <ul className="space-y-2 text-rose-200">
              <li>
                <a href="#home" className="hover:text-white transition-colors">Početna</a>
              </li>
              <li>
                <a href="#services" className="hover:text-white transition-colors">Usluge</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">O nama</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Galerija</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-white transition-colors">Kontakt</a>
              </li>
            </ul>
          </div>

          {/* Social & Info */}
          <div>
            <h4 className="mb-4">Connect With Us</h4>
            <div className="flex gap-4 mb-4">
              <a 
                href="http://instagram.com/frizerskokozmeticki_salon_sarm/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-rose-900 rounded-full flex items-center justify-center hover:bg-rose-800 transition-colors"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://www.facebook.com/p/Frizerski-kozmeticki-salon-Sarm-100062989629802/" 
                target="_blank" 
                rel="noopener noreferrer"
                className="w-10 h-10 bg-rose-900 rounded-full flex items-center justify-center hover:bg-rose-800 transition-colors"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <p className="text-rose-200 text-sm">
              Zapratite nas na društvenim mrežama za najnovije informacije i ponude
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
