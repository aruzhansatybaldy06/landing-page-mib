import { useState } from 'react';
import { ChevronDown, MessageCircle } from 'lucide-react';

const faqs = [
  {
    question: 'Кому стоит прийти?',
    answer: 'Владельцам digital-продуктов в pet-сфере: маркетплейсы, ветклиники, приложения для груминга, зоомагазины. А также маркетологам, продактам, дизайнерам и разработчикам.',
  },
  {
    question: 'Можно с питомцем?',
    answer: 'Да, если выбираете офлайн! Мы организуем специальную зону для животных. Убедитесь, что питомец социализирован. О наличии питомца укажите при регистрации.',
  },
  {
    question: 'Будет ли запись?',
    answer: 'Все участники получат доступ к видеозаписям, презентациям и текстовым расшифровкам в течение 3 дней после конференции. Доступ остаётся навсегда.',
  },
  {
    question: 'Онлайн или офлайн?',
    answer: 'Зависит от целей. Для знаний достаточно онлайн. Для нетворкинга, встреч с инвесторами и лидерами рынка — приезжайте офлайн.',
  },
  {
    question: 'Будет сертификат?',
    answer: 'Да, все участники (онлайн и офлайн) получают именной сертификат участника конференции.',
  },
];

export function MobileFAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-16 px-4 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-8">
          <h2 className="text-4xl font-bold mb-4">Вопрос-ответ</h2>
          <div className="w-16 h-1 bg-[#FFDB4D] mx-auto rounded-full"></div>
        </div>

        {/* FAQ list */}
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden active:shadow-md transition-all"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-5 py-4 flex items-center justify-between text-left active:bg-gray-50 transition-colors"
              >
                <span className="text-base font-bold text-gray-900 pr-3">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-5 h-5 text-[#FFDB4D] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-5 pb-4 text-sm text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Ask question button */}
        <div className="mt-8 text-center">
          <a
            href="#registration"
            className="inline-flex items-center gap-2 bg-black text-white px-6 py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-all"
          >
            <MessageCircle className="w-5 h-5" />
            Остались вопросы?
          </a>
        </div>

        {/* Help text */}
        <p className="mt-6 text-center text-xs text-gray-500">
          Свяжемся с вами в течение 24 часов
        </p>
      </div>
    </section>
  );
}
