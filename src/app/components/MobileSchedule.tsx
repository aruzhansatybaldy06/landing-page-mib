import { Coffee, Mic, Clock, ChevronRight } from 'lucide-react';

const scheduleItems = [
  {
    time: '10:00 - 10:30',
    title: 'Приветственный кофе',
    description: 'Нетворкинг (только офлайн)',
    icon: Coffee,
    type: 'networking',
  },
  {
    time: '11:00 - 11:30',
    title: 'Вводное слово',
    icon: Mic,
    type: 'talk',
  },
  {
    time: '11:30 - 12:10',
    title: 'Компьютерное зрение в ветеринарии',
    description: 'Андрей Соколов, Яндекс',
    icon: Mic,
    type: 'keynote',
  },
  {
    time: '12:10 - 12:50',
    title: 'Зооморфизм как драйвер лояльности',
    description: 'Мария Подольская',
    icon: Mic,
    type: 'keynote',
  },
  {
    time: '12:50 - 13:10',
    title: 'Перерыв',
    icon: Coffee,
    type: 'break',
  },
  {
    time: '13:10 - 13:40',
    title: 'От стартапа до маркетплейса №1',
    description: 'Павел Сидоров',
    icon: Mic,
    type: 'keynote',
  },
  {
    time: '13:40 - 15:00',
    title: 'Дискуссия: Pet-технологии',
    description: 'Пузырь или новая нефть?',
    icon: Mic,
    type: 'panel',
  },
  {
    time: '15:00 - 16:30',
    title: 'Нетворкинг',
    description: '«Академия», Ленинградский пр. 36',
    icon: Coffee,
    type: 'networking',
  },
];

export function MobileSchedule() {
  return (
    <section id="program" className="py-16 px-4 bg-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-10">
          <h2 className="text-4xl font-bold mb-4">Программа</h2>
          <div className="w-16 h-1 bg-[#FFDB4D] mx-auto rounded-full mb-3"></div>
          <p className="text-sm text-gray-600">
            20 июня 2025, Москва
          </p>
        </div>

        {/* Timeline */}
        <div className="space-y-3">
          {scheduleItems.map((item, index) => {
            const Icon = item.icon;
            const isHighlight = item.type === 'keynote' || item.type === 'panel';

            return (
              <div
                key={index}
                className={`relative rounded-xl overflow-hidden ${
                  isHighlight
                    ? 'bg-gradient-to-br from-gray-900 to-black text-white shadow-xl'
                    : 'bg-gray-50 border border-gray-200'
                } active:scale-98 transition-all`}
              >
                <div className="p-4">
                  <div className="flex items-start gap-3">
                    {/* Icon */}
                    <div className={`flex-shrink-0 w-12 h-12 rounded-xl flex items-center justify-center ${
                      isHighlight
                        ? 'bg-[#FFDB4D]'
                        : 'bg-white border border-gray-200'
                    }`}>
                      <Icon className={`w-6 h-6 ${isHighlight ? 'text-black' : 'text-gray-600'}`} />
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {/* Time */}
                      <div className="flex items-center gap-1.5 mb-1.5">
                        <Clock className={`w-3.5 h-3.5 ${
                          isHighlight ? 'text-[#FFDB4D]' : 'text-gray-500'
                        }`} />
                        <span className={`text-xs font-semibold ${
                          isHighlight ? 'text-[#FFDB4D]' : 'text-gray-500'
                        }`}>
                          {item.time}
                        </span>
                      </div>

                      {/* Title */}
                      <h3 className={`text-base font-bold mb-1 ${
                        isHighlight ? 'text-white' : 'text-gray-900'
                      }`}>
                        {item.title}
                      </h3>

                      {/* Description */}
                      {item.description && (
                        <p className={`text-sm ${
                          isHighlight ? 'text-gray-300' : 'text-gray-600'
                        }`}>
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Arrow indicator for highlights */}
                    {isHighlight && (
                      <ChevronRight className="w-5 h-5 text-[#FFDB4D] flex-shrink-0 mt-1" />
                    )}
                  </div>
                </div>

                {/* Highlight bar */}
                {isHighlight && (
                  <div className="h-1 bg-gradient-to-r from-[#FFDB4D] via-[#FFE666] to-[#FFDB4D]"></div>
                )}
              </div>
            );
          })}
        </div>

        {/* Bottom note */}
        <div className="mt-8 text-center">
          <div className="inline-flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-full text-xs text-gray-600">
            <Clock className="w-3.5 h-3.5" />
            <span>Продолжительность: 6+ часов</span>
          </div>
        </div>
      </div>
    </section>
  );
}
