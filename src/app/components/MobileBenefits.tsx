import { Monitor, Users, TrendingUp, Lightbulb } from 'lucide-react';

const benefits = [
  {
    icon: Monitor,
    title: 'Выбрать формат участия',
    description: 'Прийти лично или подключиться к онлайн-трансляции из любой точки мира',
    color: 'from-[#FFDB4D] to-[#FFE666]',
  },
  {
    icon: Users,
    title: 'Новые знакомства',
    description: 'Ключевые представители pet-индустрии, топ-менеджеры и инвесторы',
    color: 'from-[#FFE666] to-[#FFF099]',
  },
  {
    icon: TrendingUp,
    title: 'Тренды и кейсы',
    description: 'Эксперты покажут, как ИИ и новые форматы приносят рост выручки',
    color: 'from-[#FFF099] to-[#FFDB4D]',
  },
  {
    icon: Lightbulb,
    title: 'Инструменты роста',
    description: 'Готовые механики для применения в вашем продукте',
    color: 'from-[#FFDB4D] to-[#FFE666]',
  },
];

export function MobileBenefits() {
  return (
    <section className="py-16 px-4 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">Вы сможете</h2>
          <div className="w-16 h-1 bg-[#FFDB4D] mx-auto rounded-full"></div>
        </div>

        {/* Benefits list */}
        <div className="space-y-4">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <div
                key={index}
                className="group relative bg-white border-2 border-gray-100 rounded-2xl p-5 active:scale-98 transition-all shadow-sm active:shadow-lg"
                style={{
                  animationDelay: `${index * 100}ms`,
                }}
              >
                {/* Top gradient line */}
                <div className={`absolute top-0 left-0 right-0 h-1 rounded-t-2xl bg-gradient-to-r ${benefit.color}`}></div>

                {/* Content */}
                <div className="flex items-start gap-4">
                  {/* Icon */}
                  <div className={`flex-shrink-0 w-14 h-14 rounded-xl bg-gradient-to-br ${benefit.color} flex items-center justify-center shadow-md`}>
                    <Icon className="w-7 h-7 text-black" />
                  </div>

                  {/* Text */}
                  <div className="flex-1 pt-1">
                    <h3 className="text-lg font-bold mb-2 text-gray-900">
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {benefit.description}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom decoration */}
        <div className="mt-8 flex justify-center">
          <div className="flex gap-2">
            <div className="w-2 h-2 bg-[#FFDB4D] rounded-full"></div>
            <div className="w-2 h-2 bg-[#FFE666] rounded-full"></div>
            <div className="w-2 h-2 bg-[#FFF099] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
