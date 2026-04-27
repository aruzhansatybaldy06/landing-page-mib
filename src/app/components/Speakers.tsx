import { ImageWithFallback } from './figma/ImageWithFallback';

const speakers = [
  {
    name: 'Андрей Соколов',
    position: 'Head of Product Design',
    company: 'Яндекс',
    role: 'Ведущий конференции',
    image: 'https://images.unsplash.com/photo-1627931539006-d5c4677e05ea?w=600',
    topic: 'Компьютерное зрение в ветеринарии',
  },
  {
    name: 'Мария Подольская',
    position: 'Head of AI',
    company: 'Лаборатория инноваций',
    role: 'Спикер',
    image: 'https://images.unsplash.com/photo-1559223694-98ed5e272fef?w=600',
    topic: 'Зооморфизм как драйвер лояльности',
  },
  {
    name: 'Павел Сидоров',
    position: 'CEO',
    company: 'маркетплейс зоотоваров «Зоо-Маркет»',
    role: 'Спикер',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600',
    topic: 'От стартапа до маркетплейса №1',
  },
];

export function Speakers() {
  return (
    <section className="py-24 bg-gradient-to-b from-white to-gray-50">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Спикеры</h2>
          <div className="w-24 h-1.5 bg-[#FFDB4D] mx-auto rounded-full mb-4"></div>
          <p className="text-xl text-gray-600 max-w-3xl mx-auto">
            Ведущие эксперты индустрии поделятся своим опытом и знаниями
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 max-w-7xl mx-auto">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl md:rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
            >
              <div className="relative h-80 overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="inline-block bg-[#FFDB4D] text-black px-4 py-1.5 rounded-full text-sm font-semibold mb-3">
                    {speaker.role}
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {speaker.name}
                  </h3>
                </div>
              </div>

              <div className="p-6 space-y-3">
                <div>
                  <p className="font-semibold text-lg text-gray-900">
                    {speaker.position}
                  </p>
                  <p className="text-gray-600">
                    {speaker.company}
                  </p>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-sm text-gray-500 uppercase tracking-wide font-medium mb-1">
                    Тема доклада
                  </p>
                  <p className="text-gray-800 font-medium">
                    {speaker.topic}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
