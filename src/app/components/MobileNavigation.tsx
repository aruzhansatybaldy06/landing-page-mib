import { useState, useEffect } from 'react';
import { Menu, X, Heart, Home, Calendar, Users, HelpCircle } from 'lucide-react';

export function MobileNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#', label: 'Главная', icon: Home },
    { href: '#program', label: 'Программа', icon: Calendar },
    { href: '#registration', label: 'Регистрация', icon: Users },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/98 backdrop-blur-lg shadow-lg py-3'
            : 'bg-white/90 backdrop-blur-md py-4'
        }`}
      >
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2 group active:scale-95 transition-transform">
              <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-all ${
                isScrolled ? 'bg-[#FFDB4D]' : 'bg-[#FFDB4D] shadow-md'
              }`}>
                <Heart className="w-5 h-5 text-black fill-black" />
              </div>
              <div>
                <div className="font-bold text-base text-black">
                  Pet Day
                </div>
                <div className="text-[10px] text-gray-600">
                  20.06.2025
                </div>
              </div>
            </a>

            {/* Quick CTA button */}
            <a
              href="#registration"
              className="bg-[#FFDB4D] text-black px-5 py-2.5 rounded-lg font-bold text-sm shadow-md active:scale-95 transition-all mr-2"
            >
              Участвовать
            </a>

            {/* Hamburger button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-2 rounded-lg text-black active:bg-gray-100 transition-colors"
              aria-label="Menu"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile menu overlay */}
      {isMobileMenuOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 animate-in fade-in"
            onClick={closeMenu}
          ></div>

          <div className="fixed top-[72px] left-0 right-0 z-50 bg-white rounded-b-3xl shadow-2xl animate-in slide-up overflow-hidden">
            <div className="p-6 space-y-2">
              {navLinks.map((link, index) => {
                const Icon = link.icon;
                return (
                  <a
                    key={index}
                    href={link.href}
                    onClick={closeMenu}
                    className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50 active:bg-gray-100 transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#FFDB4D] to-[#FFE666] flex items-center justify-center group-hover:scale-110 transition-transform">
                      <Icon className="w-5 h-5 text-black" />
                    </div>
                    <span className="text-base font-semibold text-gray-900">
                      {link.label}
                    </span>
                  </a>
                );
              })}

              <div className="pt-4 border-t border-gray-100">
                <a
                  href="#registration"
                  onClick={closeMenu}
                  className="flex items-center justify-center gap-2 bg-gradient-to-r from-[#FFDB4D] to-[#FFE666] text-black px-6 py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-all"
                >
                  <Users className="w-5 h-5" />
                  Зарегистрироваться
                </a>
              </div>

              <div className="pt-2">
                <div className="text-center text-xs text-gray-500">
                  20 июня 2025 • Москва + Онлайн
                </div>
              </div>
            </div>
          </div>
        </>
      )}
    </>
  );
}
