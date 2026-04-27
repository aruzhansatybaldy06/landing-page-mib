import { Monitor, Users, TrendingUp, Lightbulb } from 'lucide-react';
import { AnimateOnScroll } from './AnimateOnScroll';

const benefits = [
  {
    icon: Monitor,
    title: 'Выбрать удобный формат участия',
    description: 'Прийти лично или подключиться к онлайн-трансляции из любой точки мира',
    gradient: 'from-[#FFDB4D] to-[#FFE666]',
  },
  {
    icon: Users,
    title: 'Завязать новые полезные знакомства',
    description: 'На конференции соберутся ключевые представители pet-индустрии, владельцы digital-продуктов, топ-менеджеры технологических компаний и инвесторы',
    gradient: 'from-[#FFE666] to-[#FFF099]',
  },
  {
    icon: TrendingUp,
    title: 'Узнать о трендах и реальных кейсах',
    description: 'Ведущие эксперты рынка на реальных примерах покажут, как внедрение ИИ, работа с лояльностью и новые форматы монетизации приносят рост выручки',
    gradient: 'from-[#FFF099] to-[#FFDB4D]',
  },
  {
    icon: Lightbulb,
    title: 'Получить практические инструменты для роста',
    description: 'Вы унесёте с собой не только впечатления, но и готовые механики, которые сможете применить в своём продукте',
    gradient: 'from-[#FFDB4D] to-[#FFE666]',
  },
];

export function Benefits() {
  return (
    <section className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Вы сможете</h2>
          <div className="w-24 h-1.5 bg-[#FFDB4D] mx-auto rounded-full"></div>
        </div>

        <div className="grid md:grid-cols-2 gap-8 max-w-7xl mx-auto">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;
            return (
              <AnimateOnScroll key={index} delay={index * 100} animation="fade-up">
                <div
                  className="group relative bg-gradient-to-br from-gray-50 to-white border border-gray-100 rounded-2xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2"
                >
                  <div className={`absolute top-0 left-0 w-full h-1.5 rounded-t-2xl bg-gradient-to-r ${benefit.gradient}`}></div>

                  <div className="flex items-start gap-6">
                    <div className={`flex-shrink-0 w-16 h-16 rounded-2xl bg-gradient-to-br ${benefit.gradient} flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300`}>
                      <Icon className="w-8 h-8 text-black" />
                    </div>

                    <div className="flex-1">
                      <h3 className="text-2xl font-bold mb-3 text-gray-900">
                        {benefit.title}
                      </h3>
                      <p className="text-gray-600 leading-relaxed">
                        {benefit.description}
                      </p>
                    </div>
                  </div>
                </div>
              </AnimateOnScroll>
            );
          })}
        </div>
      </div>
    </section>
  );
}
