import { ImageWithFallback } from './figma/ImageWithFallback';
import { Mic } from 'lucide-react';

const speakers = [
  {
    name: 'Андрей Соколов',
    position: 'Head of Product Design',
    company: 'Яндекс',
    role: 'Ведущий',
    image: 'https://images.unsplash.com/photo-1627931539006-d5c4677e05ea?w=600',
    topic: 'Компьютерное зрение в ветеринарии',
    color: 'from-[#FFDB4D] to-[#FFE666]',
  },
  {
    name: 'Мария Подольская',
    position: 'Head of AI',
    company: 'Лаборатория инноваций',
    role: 'Спикер',
    image: 'https://images.unsplash.com/photo-1559223694-98ed5e272fef?w=600',
    topic: 'Зооморфизм как драйвер лояльности',
    color: 'from-[#FFE666] to-[#FFF099]',
  },
  {
    name: 'Павел Сидоров',
    position: 'CEO',
    company: '«Зоо-Маркет»',
    role: 'Спикер',
    image: 'https://images.unsplash.com/photo-1505373877841-8d25f7d46678?w=600',
    topic: 'От стартапа до маркетплейса №1',
    color: 'from-[#FFF099] to-[#FFDB4D]',
  },
];

export function MobileSpeakers() {
  return (
    <section className="py-16 px-4 bg-gradient-to-b from-white to-gray-50">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">Спикеры</h2>
          <div className="w-16 h-1 bg-[#FFDB4D] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            Ведущие эксперты индустрии
          </p>
        </div>

        {/* Speakers list */}
        <div className="space-y-6">
          {speakers.map((speaker, index) => (
            <div
              key={index}
              className="group bg-white rounded-2xl overflow-hidden shadow-lg active:shadow-2xl active:scale-98 transition-all"
            >
              {/* Image section */}
              <div className="relative h-64 overflow-hidden bg-gray-100">
                <ImageWithFallback
                  src={speaker.image}
                  alt={speaker.name}
                  className="w-full h-full object-cover"
                />

                {/* Gradient overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent"></div>

                {/* Role badge */}
                <div className="absolute top-4 left-4">
                  <div className={`bg-gradient-to-r ${speaker.color} text-black px-4 py-1.5 rounded-full text-xs font-bold shadow-lg flex items-center gap-2`}>
                    <Mic className="w-3 h-3" />
                    {speaker.role}
                  </div>
                </div>

                {/* Name overlay */}
                <div className="absolute bottom-4 left-4 right-4">
                  <h3 className="text-2xl font-bold text-white mb-1">
                    {speaker.name}
                  </h3>
                  <p className="text-sm text-white/90">
                    {speaker.position}
                  </p>
                </div>
              </div>

              {/* Info section */}
              <div className="p-5 space-y-3">
                <div className="flex items-center gap-2">
                  <div className={`w-1 h-8 rounded-full bg-gradient-to-b ${speaker.color}`}></div>
                  <div>
                    <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold">
                      Компания
                    </p>
                    <p className="text-sm font-medium text-gray-900">
                      {speaker.company}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-gray-100">
                  <p className="text-xs text-gray-500 uppercase tracking-wide font-semibold mb-1.5">
                    Тема доклада
                  </p>
                  <p className="text-sm font-semibold text-gray-900 leading-relaxed">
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
