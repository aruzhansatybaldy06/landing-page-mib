import { Calendar, Clock, MapPin, Monitor } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden bg-gradient-to-br from-white via-[#FFFEF0] to-[#FFF9E0]">
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 py-20 relative z-10">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-8">
            <div className="inline-block">
              <div className="bg-black text-white px-6 py-2 rounded-full inline-flex items-center gap-2 shadow-lg">
                <div className="w-2 h-2 bg-[#FFDB4D] rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">20 июня 2025 • 11:00 МСК</span>
              </div>
            </div>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold leading-tight tracking-tight">
              Yandex
              <br />
              <span className="text-[#FFDB4D] drop-shadow-lg">Pet Day</span>
            </h1>

            <p className="text-lg sm:text-xl md:text-2xl text-gray-700 leading-relaxed max-w-2xl">
              Конференция по digital-продуктам в сфере зообизнеса и сервисов для животных
            </p>

            <div className="grid sm:grid-cols-2 gap-4 max-w-2xl">
              <div className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-gray-100">
                <MapPin className="w-5 h-5 text-[#FFDB4D] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-sm text-gray-900">Офлайн</p>
                  <p className="text-sm text-gray-600">«Академия», Москва</p>
                </div>
              </div>

              <div className="flex items-start gap-3 bg-white/80 backdrop-blur-sm p-4 rounded-xl shadow-sm border border-gray-100">
                <Monitor className="w-5 h-5 text-[#FFDB4D] flex-shrink-0 mt-1" />
                <div>
                  <p className="font-medium text-sm text-gray-900">Онлайн</p>
                  <p className="text-sm text-gray-600">Прямая трансляция</p>
                </div>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#registration"
                className="group bg-[#FFDB4D] text-black px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-[#FFE666] transition-all duration-300 transform hover:scale-105 text-center"
              >
                Участвовать
                <span className="inline-block ml-2 group-hover:translate-x-1 transition-transform">→</span>
              </a>

              <a
                href="#program"
                className="bg-white border-2 border-black text-black px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:shadow-xl hover:bg-gray-50 transition-all duration-300 text-center"
              >
                Программа
              </a>
            </div>
          </div>

          <div className="relative lg:block hidden">
            <div className="relative">
              <div className="absolute -inset-4 bg-gradient-to-r from-[#FFDB4D] to-[#FFE666] rounded-3xl blur-2xl opacity-30"></div>
              <div className="relative grid grid-cols-2 gap-4">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1560112284-4d9d20a6cdd7?w=800"
                  alt="Happy dog and cat together"
                  className="rounded-2xl shadow-2xl object-cover h-80 w-full"
                />
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=800"
                  alt="Dog and cat friends"
                  className="rounded-2xl shadow-2xl object-cover h-80 w-full mt-12"
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounce">
        <div className="w-8 h-12 rounded-full border-2 border-black/20 flex items-start justify-center p-2">
          <div className="w-1.5 h-3 bg-black/40 rounded-full"></div>
        </div>
      </div>
    </section>
  );
}
