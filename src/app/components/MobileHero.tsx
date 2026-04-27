import { Calendar, MapPin, Monitor, ArrowRight } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function MobileHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#FFFEF0] to-[#FFF9E0] pt-20 pb-8 px-4">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-0 w-64 h-64 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-0 w-64 h-64 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md mx-auto relative z-10 space-y-6">
        {/* Date badge */}
        <div className="flex justify-center">
          <div className="bg-black text-white px-5 py-2.5 rounded-full inline-flex items-center gap-2 shadow-xl">
            <div className="w-2 h-2 bg-[#FFDB4D] rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold">20 июня 2025 • 11:00</span>
          </div>
        </div>

        {/* Main title */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold leading-tight tracking-tight">
            Yandex
          </h1>
          <h1 className="text-6xl font-bold leading-tight tracking-tight">
            <span className="text-[#FFDB4D] drop-shadow-lg">Pet Day</span>
          </h1>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-3 py-4">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1560112284-4d9d20a6cdd7?w=400"
            alt="Happy pets"
            className="rounded-xl shadow-xl object-cover h-40 w-full"
          />
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=400"
            alt="Dog and cat friends"
            className="rounded-xl shadow-xl object-cover h-40 w-full"
          />
        </div>

        {/* Description */}
        <p className="text-center text-base text-gray-700 leading-relaxed px-2">
          Конференция по digital-продуктам в сфере зообизнеса и сервисов для животных
        </p>

        {/* Format cards */}
        <div className="space-y-3">
          <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100">
            <MapPin className="w-5 h-5 text-[#FFDB4D] flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm text-gray-900">Офлайн</p>
              <p className="text-xs text-gray-600">«Академия», Москва</p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/90 backdrop-blur-sm p-4 rounded-xl shadow-lg border border-gray-100">
            <Monitor className="w-5 h-5 text-[#FFDB4D] flex-shrink-0" />
            <div>
              <p className="font-semibold text-sm text-gray-900">Онлайн</p>
              <p className="text-xs text-gray-600">Прямая трансляция</p>
            </div>
          </div>
        </div>

        {/* CTA buttons */}
        <div className="space-y-3 pt-2">
          <a
            href="#registration"
            className="group bg-[#FFDB4D] text-black px-8 py-4 rounded-xl font-bold text-base shadow-xl hover:shadow-2xl hover:bg-[#FFE666] transition-all duration-300 active:scale-95 flex items-center justify-center gap-2 w-full"
          >
            Участвовать
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>

          <a
            href="#program"
            className="bg-white border-2 border-black text-black px-8 py-4 rounded-xl font-bold text-base shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-300 active:scale-95 flex items-center justify-center w-full"
          >
            Программа
          </a>
        </div>

        {/* Scroll indicator */}
        <div className="flex justify-center pt-6 pb-4">
          <div className="w-6 h-10 rounded-full border-2 border-black/20 flex items-start justify-center p-1.5 animate-bounce">
            <div className="w-1 h-2 bg-black/40 rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
