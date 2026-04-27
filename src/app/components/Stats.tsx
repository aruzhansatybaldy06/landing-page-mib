import { TrendingUp, Users, Building2, Video } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Участников',
    description: 'Ожидаемое количество гостей',
  },
  {
    icon: Building2,
    value: '50+',
    label: 'Компаний',
    description: 'Представителей Pet-индустрии',
  },
  {
    icon: TrendingUp,
    value: '$2.5B',
    label: 'Рынок',
    description: 'Объем Pet-tech рынка в России',
  },
  {
    icon: Video,
    value: '6',
    label: 'Часов',
    description: 'Насыщенной программы',
  },
];

export function Stats() {
  return (
    <section className="py-20 bg-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 max-w-7xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="group text-center p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-[#FFDB4D]/50 transition-all duration-300"
              >
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-[#FFDB4D] mb-4 group-hover:scale-110 transition-transform">
                  <Icon className="w-8 h-8 text-black" />
                </div>

                <div className="text-4xl md:text-5xl font-bold mb-2 text-[#FFDB4D]">
                  {stat.value}
                </div>

                <div className="text-xl font-semibold mb-1">
                  {stat.label}
                </div>

                <div className="text-sm text-gray-400">
                  {stat.description}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
