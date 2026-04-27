import { Coffee, Mic, Clock } from 'lucide-react';

const scheduleItems = [
  {
    time: '10:00 - 10:30',
    title: 'Приветственный кофе',
    description: 'Нетворкинг с участниками и партнёрами (только офлайн)',
    icon: Coffee,
    type: 'networking',
  },
  {
    time: '11:00 - 11:30',
    title: 'Вводное слово',
    description: '',
    icon: Mic,
    type: 'talk',
  },
  {
    time: '11:30 - 12:10',
    title: 'Компьютерное зрение в ветеринарии',
    description: 'Андрей Соколов, Head of Product Design, Яндекс',
    icon: Mic,
    type: 'talk',
    speaker: true,
  },
  {
    time: '12:10 - 12:50',
    title: 'Зооморфизм как драйвер лояльности',
    description: 'Мария Подольская, Head of AI, Лаборатория инноваций',
    icon: Mic,
    type: 'talk',
    speaker: true,
  },
  {
    time: '12:50 - 13:10',
    title: 'Перерыв',
    description: '',
    icon: Coffee,
    type: 'break',
  },
  {
    time: '13:10 - 13:40',
    title: 'От стартапа до маркетплейса №1: ошибки и победы',
    description: 'Павел Сидоров - CEO маркетплейс зоотоваров «Зоо-Маркет»',
    icon: Mic,
    type: 'talk',
    speaker: true,
  },
  {
    time: '13:40 - 15:00',
    title: 'Дискуссия «Инвестиции в Pet-технологии: пузырь или новая нефть?»',
    description: '',
    icon: Mic,
    type: 'panel',
  },
  {
    time: '15:00 - 16:30',
    title: 'Нетворкинг',
    description: 'Встречаемся в ивент-пространстве «Академия», Москва, Ленинградский проспект 36',
    icon: Coffee,
    type: 'networking',
  },
];

export function Schedule() {
  return (
    <section id="program" className="py-24 bg-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Программа</h2>
          <div className="w-24 h-1.5 bg-[#FFDB4D] mx-auto rounded-full mb-4"></div>
          <p className="text-xl text-gray-600">
            20 июня 2025, Москва
          </p>
        </div>

        <div className="max-w-5xl mx-auto">
          <div className="relative">
            <div className="absolute left-8 top-0 bottom-0 w-0.5 bg-gradient-to-b from-[#FFDB4D] via-gray-200 to-[#FFDB4D] hidden md:block"></div>

            <div className="space-y-8">
              {scheduleItems.map((item, index) => {
                const Icon = item.icon;
                const isHighlight = item.speaker || item.type === 'panel';

                return (
                  <div
                    key={index}
                    className={`relative md:pl-24 group ${
                      isHighlight ? 'md:pr-0' : ''
                    }`}
                  >
                    <div className="hidden md:flex absolute left-0 w-16 h-16 rounded-2xl bg-gradient-to-br from-[#FFDB4D] to-[#FFE666] items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <Icon className="w-7 h-7 text-black" />
                    </div>

                    <div
                      className={`${
                        isHighlight
                          ? 'bg-gradient-to-br from-gray-900 to-black text-white'
                          : 'bg-gray-50 border border-gray-200'
                      } rounded-xl md:rounded-2xl p-5 md:p-8 hover:shadow-xl transition-all duration-300 ${
                        isHighlight ? 'hover:-translate-y-1' : ''
                      }`}
                    >
                      <div className="flex items-start gap-4 mb-3">
                        <div className="md:hidden flex-shrink-0 w-12 h-12 rounded-xl bg-gradient-to-br from-[#FFDB4D] to-[#FFE666] flex items-center justify-center">
                          <Icon className="w-6 h-6 text-black" />
                        </div>
                        <div className="flex-1">
                          <div className="flex items-center gap-3 mb-2">
                            <Clock className={`w-4 h-4 ${isHighlight ? 'text-[#FFDB4D]' : 'text-gray-500'}`} />
                            <span
                              className={`text-sm font-semibold ${
                                isHighlight ? 'text-[#FFDB4D]' : 'text-gray-500'
                              }`}
                            >
                              {item.time}
                            </span>
                          </div>

                          <h3
                            className={`text-xl md:text-2xl font-bold mb-2 ${
                              isHighlight ? 'text-white' : 'text-gray-900'
                            }`}
                          >
                            {item.title}
                          </h3>

                          {item.description && (
                            <p
                              className={`${
                                isHighlight ? 'text-gray-300' : 'text-gray-600'
                              } leading-relaxed`}
                            >
                              {item.description}
                            </p>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
