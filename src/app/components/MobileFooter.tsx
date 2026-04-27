import { Heart, MapPin, Calendar } from 'lucide-react';

export function MobileFooter() {
  return (
    <footer className="bg-black text-white py-10 px-4">
      <div className="max-w-md mx-auto">
        {/* Logo section */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center gap-2 mb-3">
            <div className="w-12 h-12 bg-[#FFDB4D] rounded-full flex items-center justify-center">
              <Heart className="w-6 h-6 text-black fill-black" />
            </div>
          </div>
          <div className="font-bold text-xl mb-1">Yandex Pet Day</div>
          <div className="text-sm text-gray-400">20 июня 2025</div>
        </div>

        {/* Info cards */}
        <div className="space-y-3 mb-6">
          <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
            <Calendar className="w-5 h-5 text-[#FFDB4D] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold mb-1">Когда</p>
              <p className="text-xs text-gray-400">20 июня 2025, 11:00 МСК</p>
            </div>
          </div>

          <div className="flex items-start gap-3 bg-white/5 p-4 rounded-xl border border-white/10">
            <MapPin className="w-5 h-5 text-[#FFDB4D] flex-shrink-0 mt-0.5" />
            <div>
              <p className="text-sm font-semibold mb-1">Где</p>
              <p className="text-xs text-gray-400">
                ивент-пространство «Академия»,
                <br />
                Ленинградский пр. 36, Москва
              </p>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-800 my-6"></div>

        {/* Links */}
        <div className="text-center space-y-3 mb-6">
          <a
            href="#"
            className="block text-sm text-gray-400 active:text-[#FFDB4D] transition-colors"
          >
            Политика конфиденциальности
          </a>
        </div>

        {/* Organizer */}
        <div className="text-center mb-6">
          <p className="text-xs text-gray-500 mb-1">Организатор</p>
          <p className="text-sm font-semibold">Яндекс Реклама</p>
        </div>

        {/* Copyright */}
        <div className="text-center text-xs text-gray-600">
          © Yandex Pet Day, 2025
        </div>

        {/* Bottom decoration */}
        <div className="mt-6 flex justify-center gap-2">
          <div className="w-1.5 h-1.5 bg-[#FFDB4D] rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-[#FFE666] rounded-full"></div>
          <div className="w-1.5 h-1.5 bg-[#FFF099] rounded-full"></div>
        </div>
      </div>
    </footer>
  );
}
