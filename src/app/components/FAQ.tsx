import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';
import * as Dialog from '@radix-ui/react-dialog';
import { X } from 'lucide-react';

const faqs = [
  {
    question: 'Кому точно стоит прийти на конференцию?',
    answer: 'Владельцам и сотрудникам digital-продуктов в сфере зообизнеса: маркетплейсы, ветклиники, приложения для груминга, зоомагазины, агрегаторы. А также маркетологам, продактам, дизайнерам и разработчикам, которые хотят зайти в этот быстрорастущий рынок или масштабировать свои проекты.',
  },
  {
    question: 'Я могу прийти с питомцем?',
    answer: 'Да, если выбираете офлайн-формат! Мы организуем специальную зону для животных с водой, мисками и необходимыми принадлежностями. Но убедительная просьба: убедитесь, что питомец социализирован и комфортно чувствует себя в обществе людей и других животных. О наличии питомца нужно предупредить заранее при регистрации.',
  },
  {
    question: 'Будет ли запись докладов для онлайн-участников?',
    answer: 'Обязательно. Все зарегистрированные участники (и офлайн, и онлайн) получат доступ к видеозаписям, презентациям спикеров и текстовым расшифровкам в течение 3 дней после конференции. Доступ остаётся у вас навсегда.',
  },
  {
    question: 'Я из другого города. Есть ли смысл ехать в Москву или достаточно онлайн?',
    answer: 'Зависит от ваших целей. Если вам нужны исключительно знания и контент — онлайн-формата достаточно. Если вы ищете партнёров, инвесторов, хотите «вживую» пообщаться с лидерами рынка и почувствовать комьюнити - приезжайте. Офлайн-участников ждёт закрытый бизнес-завтрак и неформальное общение после основной программы.',
  },
  {
    question: 'Будут ли сертификаты или другие документы об участии?',
    answer: 'Да, все участники (онлайн и офлайн) получают именной сертификат участника конференции.',
  },
];

function QuestionModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', question: '' });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setIsOpen(false);
      setFormData({ name: '', email: '', question: '' });
    }, 2000);
  };

  return (
    <Dialog.Root open={isOpen} onOpenChange={setIsOpen}>
      <Dialog.Trigger asChild>
        <button className="bg-black text-white px-8 py-4 rounded-xl font-semibold text-lg shadow-lg hover:bg-gray-800 transition-all duration-300 flex items-center gap-3 mx-auto hover:scale-105">
          <HelpCircle className="w-5 h-5" />
          Остались вопросы?
        </button>
      </Dialog.Trigger>

      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 animate-in fade-in" />
        <Dialog.Content className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-white rounded-3xl p-8 w-full max-w-2xl max-h-[90vh] overflow-y-auto z-50 shadow-2xl animate-in fade-in zoom-in">
          <Dialog.Close asChild>
            <button className="absolute top-6 right-6 p-2 rounded-full hover:bg-gray-100 transition-colors">
              <X className="w-6 h-6" />
            </button>
          </Dialog.Close>

          <Dialog.Title className="text-3xl font-bold mb-2">Задайте вопрос</Dialog.Title>
          <Dialog.Description className="text-gray-600 mb-8">
            Мы ответим вам в ближайшее время
          </Dialog.Description>

          {submitted ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-[#FFDB4D] rounded-full mb-4">
                <svg className="w-8 h-8 text-black" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-2xl font-bold mb-2">Вопрос отправлен!</h3>
              <p className="text-gray-600">Мы свяжемся с вами в ближайшее время</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label htmlFor="modal-name" className="block text-sm font-semibold mb-2">
                  Имя
                </label>
                <input
                  type="text"
                  id="modal-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FFDB4D] focus:border-transparent transition-all"
                  placeholder="Ваше имя"
                />
              </div>

              <div>
                <label htmlFor="modal-email" className="block text-sm font-semibold mb-2">
                  Почта
                </label>
                <input
                  type="email"
                  id="modal-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FFDB4D] focus:border-transparent transition-all"
                  placeholder="your@email.com"
                />
              </div>

              <div>
                <label htmlFor="modal-question" className="block text-sm font-semibold mb-2">
                  Опишите ваш вопрос
                </label>
                <textarea
                  id="modal-question"
                  required
                  value={formData.question}
                  onChange={(e) => setFormData({ ...formData, question: e.target.value })}
                  rows={5}
                  className="w-full px-4 py-3 rounded-xl border border-gray-200 focus:outline-none focus:ring-2 focus:ring-[#FFDB4D] focus:border-transparent transition-all resize-none"
                  placeholder="Введите ваш вопрос..."
                />
              </div>

              <button
                type="submit"
                className="w-full bg-[#FFDB4D] text-black font-bold py-4 px-8 rounded-xl text-lg shadow-lg hover:bg-[#FFE666] transition-all duration-300"
              >
                Отправить вопрос
              </button>
            </form>
          )}
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section className="py-24 bg-gradient-to-b from-gray-50 to-white">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold mb-6">Вопрос-ответ</h2>
          <div className="w-24 h-1.5 bg-[#FFDB4D] mx-auto rounded-full"></div>
        </div>

        <div className="max-w-4xl mx-auto space-y-4 mb-12">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="bg-white rounded-2xl shadow-sm hover:shadow-lg transition-all duration-300 overflow-hidden border border-gray-100"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
                className="w-full px-8 py-6 flex items-center justify-between text-left hover:bg-gray-50 transition-colors"
              >
                <span className="text-lg md:text-xl font-bold text-gray-900 pr-4">
                  {faq.question}
                </span>
                <ChevronDown
                  className={`w-6 h-6 text-[#FFDB4D] flex-shrink-0 transition-transform duration-300 ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>

              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === index ? 'max-h-96' : 'max-h-0'
                }`}
              >
                <div className="px-8 pb-6 text-gray-600 leading-relaxed">
                  {faq.answer}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="flex justify-center">
          <QuestionModal />
        </div>
      </div>
    </section>
  );
}
