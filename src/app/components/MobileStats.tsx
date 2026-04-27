import { TrendingUp, Users, Building2, Video } from 'lucide-react';

const stats = [
  {
    icon: Users,
    value: '500+',
    label: 'Участников',
  },
  {
    icon: Building2,
    value: '50+',
    label: 'Компаний',
  },
  {
    icon: TrendingUp,
    value: '$2.5B',
    label: 'Рынок',
  },
  {
    icon: Video,
    value: '6',
    label: 'Часов',
  },
];

export function MobileStats() {
  return (
    <section className="py-12 px-4 bg-gradient-to-br from-black to-gray-900 text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-0 left-0 w-48 h-48 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-48 h-48 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md mx-auto relative z-10">
        {/* Stats grid */}
        <div className="grid grid-cols-2 gap-4">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center p-5 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm active:bg-white/10 active:scale-95 transition-all"
              >
                {/* Icon */}
                <div className="inline-flex items-center justify-center w-12 h-12 rounded-xl bg-[#FFDB4D] mb-3">
                  <Icon className="w-6 h-6 text-black" />
                </div>

                {/* Value */}
                <div className="text-3xl font-bold mb-1 text-[#FFDB4D]">
                  {stat.value}
                </div>

                {/* Label */}
                <div className="text-sm font-medium text-white">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>

        {/* Additional info */}
        <div className="mt-6 text-center">
          <p className="text-sm text-gray-400">
            Pet-tech рынок в России
          </p>
        </div>
      </div>
    </section>
  );
}
