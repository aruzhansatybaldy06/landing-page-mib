import { useState, useEffect } from 'react';
import { Menu, X, Heart } from 'lucide-react';

export function Navigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#program', label: 'Программа' },
    { href: '#registration', label: 'Регистрация' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/95 backdrop-blur-lg shadow-lg py-4'
          : 'bg-transparent py-6'
      }`}
    >
      <div className="container mx-auto px-6">
        <div className="flex items-center justify-between">
          <a href="#" className="flex items-center gap-3 group">
            <div className={`w-12 h-12 rounded-full flex items-center justify-center transition-all ${
              isScrolled ? 'bg-[#FFDB4D]' : 'bg-white shadow-lg'
            }`}>
              <Heart className="w-6 h-6 text-black fill-black" />
            </div>
            <div>
              <div className={`font-bold text-xl transition-colors ${
                isScrolled ? 'text-black' : 'text-white drop-shadow-lg'
              }`}>
                Yandex Pet Day
              </div>
              <div className={`text-sm transition-colors ${
                isScrolled ? 'text-gray-600' : 'text-white/90 drop-shadow'
              }`}>
                20 июня 2025
              </div>
            </div>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`font-semibold transition-colors hover:text-[#FFDB4D] ${
                  isScrolled ? 'text-black' : 'text-white drop-shadow-lg'
                }`}
              >
                {link.label}
              </a>
            ))}

            <a
              href="#registration"
              className="bg-[#FFDB4D] text-black px-6 py-3 rounded-xl font-semibold shadow-lg hover:bg-[#FFE666] transition-all hover:scale-105"
            >
              Участвовать
            </a>
          </div>

          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className={`md:hidden p-2 rounded-lg transition-colors ${
              isScrolled ? 'text-black' : 'text-white'
            }`}
          >
            {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isMobileMenuOpen && (
          <div className="md:hidden mt-6 p-6 bg-white rounded-2xl shadow-xl space-y-4">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setIsMobileMenuOpen(false)}
                className="block text-black font-semibold hover:text-[#FFDB4D] transition-colors py-2"
              >
                {link.label}
              </a>
            ))}
            <a
              href="#registration"
              onClick={() => setIsMobileMenuOpen(false)}
              className="block bg-[#FFDB4D] text-black px-6 py-3 rounded-xl font-semibold text-center shadow-lg"
            >
              Участвовать
            </a>
          </div>
        )}
      </div>
    </nav>
  );
}
