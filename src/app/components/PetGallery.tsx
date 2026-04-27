import { ImageWithFallback } from './figma/ImageWithFallback';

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
    url: 'https://images.unsplash.com/photo-1673454316158-a5f11e2c8a11?w=600',
    alt: 'Dog portrait',
  },
];

export function PetGallery() {
  return (
    <section className="py-16 bg-gradient-to-b from-white to-gray-50 overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-gray-600 text-lg">
            Конференция, созданная с любовью к домашним питомцам
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {petImages.map((image, index) => (
            <div
              key={index}
              className="group relative aspect-square overflow-hidden rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <ImageWithFallback
                src={image.url}
                alt={image.alt}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
            </div>
          ))}
        </div>

        <div className="mt-12 text-center">
          <div className="inline-flex items-center gap-3 bg-[#FFDB4D] text-black px-8 py-4 rounded-full font-semibold shadow-lg">
            <span className="text-2xl">🐾</span>
            <span>Питомцы приветствуются на офлайн-мероприятии</span>
            <span className="text-2xl">🐾</span>
          </div>
        </div>
      </div>
    </section>
  );
}
