import { Heart } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-black text-white py-12">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-2">
            <div className="w-10 h-10 bg-[#FFDB4D] rounded-full flex items-center justify-center">
              <Heart className="w-5 h-5 text-black fill-black" />
            </div>
            <div>
              <div className="font-bold text-lg">Yandex Pet Day</div>
              <div className="text-sm text-gray-400">20 июня 2025</div>
            </div>
          </div>

          <div className="flex items-center gap-8">
            <a
              href="#"
              className="text-gray-400 hover:text-[#FFDB4D] transition-colors text-sm"
            >
              Политика конфиденциальности
            </a>
            <div className="text-gray-500 text-sm">
              © Yandex Pet Day, 2025
            </div>
          </div>
        </div>

        <div className="mt-8 pt-8 border-t border-gray-800 text-center">
          <p className="text-gray-500 text-sm">
            Организатор: Яндекс Реклама • Место проведения: ивент-пространство «Академия», Ленинградский проспект 36, Москва
          </p>
        </div>
      </div>
    </footer>
  );
}
