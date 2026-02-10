import { useState } from 'react';
import { Menu, X, Instagram, Facebook } from 'lucide-react';

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setIsMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-white/95 backdrop-blur-sm shadow-sm z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-4">
          {/* Logo */}
          <div className="flex items-center">
            <img src="/favicon.png" alt="Šarm - Frizersko kozmetički salon Petrovac na Mlavi" className="h-10" />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-rose-900 transition-colors">
              Početna
            </button>
            <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-rose-900 transition-colors">
              Usluge
            </button>
            <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-rose-900 transition-colors">
              O nama
            </button>
            <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-rose-900 transition-colors">
              Galerija
            </button>
            <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-rose-900 transition-colors">
              Kontakt
            </button>
          </nav>

          {/* Social Icons */}
          <div className="hidden md:flex items-center gap-4">
            <a 
              href="http://instagram.com/frizerskokozmeticki_salon_sarm/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-rose-900 transition-colors"
            >
              <Instagram className="w-5 h-5" />
            </a>
            <a 
              href="https://www.facebook.com/p/Frizerski-kozmeticki-salon-Sarm-100062989629802/" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-gray-700 hover:text-rose-900 transition-colors"
            >
              <Facebook className="w-5 h-5" />
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-gray-700"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden py-4 border-t border-gray-200">
            <nav className="flex flex-col gap-4">
              <button onClick={() => scrollToSection('home')} className="text-gray-700 hover:text-rose-900 transition-colors text-left">
                Početna
              </button>
              <button onClick={() => scrollToSection('services')} className="text-gray-700 hover:text-rose-900 transition-colors text-left">
                Usluge
              </button>
              <button onClick={() => scrollToSection('about')} className="text-gray-700 hover:text-rose-900 transition-colors text-left">
                O nama
              </button>
              <button onClick={() => scrollToSection('gallery')} className="text-gray-700 hover:text-rose-900 transition-colors text-left">
                Galerija
              </button>
              <button onClick={() => scrollToSection('contact')} className="text-gray-700 hover:text-rose-900 transition-colors text-left">
                Kontakt
              </button>
              <div className="flex items-center gap-4 pt-4 border-t border-gray-200">
                <a 
                  href="http://instagram.com/frizerskokozmeticki_salon_sarm/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-rose-900 transition-colors"
                >
                  <Instagram className="w-5 h-5" />
                </a>
                <a 
                  href="https://www.facebook.com/p/Frizerski-kozmeticki-salon-Sarm-100062989629802/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className="text-gray-700 hover:text-rose-900 transition-colors"
                >
                  <Facebook className="w-5 h-5" />
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}
