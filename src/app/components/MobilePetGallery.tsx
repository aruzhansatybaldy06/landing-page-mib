import { useState, useRef, useEffect } from 'react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const petImages = [
  {
    url: 'https://images.unsplash.com/photo-1770550460163-df00c1af55b3?w=600',
    alt: 'Cute cat in sweater',
  },
  {
    url: 'https://images.unsplash.com/photo-1646328699467-29275c39f995?w=600',
    alt: 'Dog with bandana',
  },
  {
    url: 'https://images.unsplash.com/photo-1707344161468-72c0dfa30f1e?w=600',
    alt: 'Two cats together',
  },
  {
    url: 'https://images.unsplash.com/photo-1509205477838-a534e43a849f?w=600',
    alt: 'Dog and cat friendship',
  },
  {
    url: 'https://images.unsplash.com/photo-1672334656172-bfc67c5a926f?w=600',
    alt: 'Small dog in shirt',
  },
  {
    url: 'https://images.unsplash.com/photo-1450778869180-41d0601e046e?w=600',
    alt: 'Dog and cat friends',
  },
];

export function MobilePetGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.offsetWidth;

      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        setCurrentIndex(Math.max(0, currentIndex - 1));
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        setCurrentIndex(Math.min(petImages.length - 1, currentIndex + 1));
      }
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const itemWidth = container.offsetWidth;
      const newIndex = Math.round(scrollPosition / itemWidth);
      setCurrentIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-md mx-auto px-4">
        {/* Header */}
        <div className="text-center mb-8">
          <p className="text-gray-600 text-sm leading-relaxed">
            Конференция, созданная с любовью
            <br />
            к домашним питомцам
          </p>
        </div>

        {/* Swipeable gallery */}
        <div className="relative">
          {/* Images container */}
          <div
            ref={scrollContainerRef}
            className="flex gap-4 overflow-x-scroll snap-x snap-mandatory scrollbar-hide pb-4"
            style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
          >
            {petImages.map((image, index) => (
              <div
                key={index}
                className="flex-shrink-0 w-full snap-center"
              >
                <div className="relative aspect-square rounded-2xl overflow-hidden shadow-xl">
                  <ImageWithFallback
                    src={image.url}
                    alt={image.alt}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent"></div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation arrows */}
          {currentIndex > 0 && (
            <button
              onClick={() => scroll('left')}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-all"
              aria-label="Previous image"
            >
              <ChevronLeft className="w-5 h-5 text-black" />
            </button>
          )}

          {currentIndex < petImages.length - 1 && (
            <button
              onClick={() => scroll('right')}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 backdrop-blur-sm rounded-full shadow-lg flex items-center justify-center active:scale-95 transition-all"
              aria-label="Next image"
            >
              <ChevronRight className="w-5 h-5 text-black" />
            </button>
          )}

          {/* Dots indicator */}
          <div className="flex justify-center gap-2 mt-4">
            {petImages.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  if (scrollContainerRef.current) {
                    const container = scrollContainerRef.current;
                    const scrollAmount = container.offsetWidth * index;
                    container.scrollTo({ left: scrollAmount, behavior: 'smooth' });
                  }
                }}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentIndex
                    ? 'bg-[#FFDB4D] w-8'
                    : 'bg-gray-300'
                }`}
                aria-label={`Go to image ${index + 1}`}
              />
            ))}
          </div>
        </div>

        {/* Pet-friendly badge */}
        <div className="mt-8">
          <div className="bg-gradient-to-r from-[#FFDB4D] to-[#FFE666] text-black px-6 py-4 rounded-2xl shadow-lg text-center">
            <div className="flex items-center justify-center gap-2 mb-1">
              <span className="text-2xl">🐾</span>
              <span className="font-bold text-base">Pet-Friendly</span>
              <span className="text-2xl">🐾</span>
            </div>
            <p className="text-xs font-medium">
              Питомцы приветствуются на офлайн-мероприятии
            </p>
          </div>
        </div>
      </div>

      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
      `}</style>
    </section>
  );
}
