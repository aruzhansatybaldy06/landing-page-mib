import { useState } from 'react';
import { CheckCircle2, MapPin, Monitor, Send, Sparkles } from 'lucide-react';

export function MobileRegistration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    format: '',
  });
  const [submitted, setSubmitted] = useState(false);
  const [focusedField, setFocusedField] = useState<string | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', email: '', format: '' });
    }, 3000);
  };

  return (
    <section id="registration" className="py-16 px-4 bg-gradient-to-br from-gray-900 via-black to-gray-900 text-white relative overflow-hidden">
      {/* Background effects */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-10 right-0 w-64 h-64 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 left-0 w-64 h-64 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="max-w-md mx-auto relative z-10">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="inline-flex items-center gap-2 mb-4">
            <Sparkles className="w-5 h-5 text-[#FFDB4D]" />
            <h2 className="text-4xl font-bold">Присоединяйтесь</h2>
            <Sparkles className="w-5 h-5 text-[#FFDB4D]" />
          </div>
          <div className="w-16 h-1 bg-[#FFDB4D] mx-auto rounded-full mb-4"></div>
          <p className="text-sm text-gray-300">
            Зарегистрируйтесь и получите доступ
          </p>
        </div>

        {/* Form container */}
        <div className="bg-white/10 backdrop-blur-xl rounded-2xl p-6 border border-white/20 shadow-2xl">
          {submitted ? (
            <div className="text-center py-12">
              <div className="inline-flex items-center justify-center w-20 h-20 bg-[#FFDB4D] rounded-full mb-6 animate-bounce">
                <CheckCircle2 className="w-10 h-10 text-black" />
              </div>
              <h3 className="text-2xl font-bold mb-3">Готово! 🎉</h3>
              <p className="text-gray-300">
                Подтверждение отправлено на почту
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Name field */}
              <div>
                <label htmlFor="mobile-name" className="block text-sm font-semibold mb-2 text-gray-200">
                  Имя
                </label>
                <input
                  type="text"
                  id="mobile-name"
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  onFocus={() => setFocusedField('name')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-4 rounded-xl bg-white/10 border-2 text-white placeholder-gray-400 focus:outline-none transition-all text-base ${
                    focusedField === 'name'
                      ? 'border-[#FFDB4D] bg-white/15'
                      : 'border-white/20'
                  }`}
                  placeholder="Ваше имя"
                />
              </div>

              {/* Email field */}
              <div>
                <label htmlFor="mobile-email" className="block text-sm font-semibold mb-2 text-gray-200">
                  Почта
                </label>
                <input
                  type="email"
                  id="mobile-email"
                  required
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  onFocus={() => setFocusedField('email')}
                  onBlur={() => setFocusedField(null)}
                  className={`w-full px-5 py-4 rounded-xl bg-white/10 border-2 text-white placeholder-gray-400 focus:outline-none transition-all text-base ${
                    focusedField === 'email'
                      ? 'border-[#FFDB4D] bg-white/15'
                      : 'border-white/20'
                  }`}
                  placeholder="your@email.com"
                />
              </div>

              {/* Format selection */}
              <div>
                <label className="block text-sm font-semibold mb-3 text-gray-200">
                  Формат участия
                </label>
                <div className="space-y-3">
                  {/* Offline option */}
                  <label
                    className={`relative block cursor-pointer ${
                      formData.format === 'offline' ? 'ring-2 ring-[#FFDB4D]' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="mobile-format"
                      value="offline"
                      checked={formData.format === 'offline'}
                      onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                      className="sr-only"
                    />
                    <div className={`bg-white/10 border-2 rounded-xl p-4 transition-all active:scale-98 ${
                      formData.format === 'offline'
                        ? 'border-[#FFDB4D] bg-white/15'
                        : 'border-white/20'
                    }`}>
                      <div className="flex items-start gap-3">
                        <MapPin className="w-6 h-6 text-[#FFDB4D] flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-bold text-base mb-1">Офлайн</h4>
                          <p className="text-xs text-gray-300">
                            Москва, «Академия»
                          </p>
                          <p className="text-xs text-[#FFDB4D] mt-1.5">
                            ⚡ Мест ограничено
                          </p>
                        </div>
                        {formData.format === 'offline' && (
                          <CheckCircle2 className="w-6 h-6 text-[#FFDB4D] flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  </label>

                  {/* Online option */}
                  <label
                    className={`relative block cursor-pointer ${
                      formData.format === 'online' ? 'ring-2 ring-[#FFDB4D]' : ''
                    }`}
                  >
                    <input
                      type="radio"
                      name="mobile-format"
                      value="online"
                      checked={formData.format === 'online'}
                      onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                      className="sr-only"
                    />
                    <div className={`bg-white/10 border-2 rounded-xl p-4 transition-all active:scale-98 ${
                      formData.format === 'online'
                        ? 'border-[#FFDB4D] bg-white/15'
                        : 'border-white/20'
                    }`}>
                      <div className="flex items-start gap-3">
                        <Monitor className="w-6 h-6 text-[#FFDB4D] flex-shrink-0 mt-0.5" />
                        <div className="flex-1">
                          <h4 className="font-bold text-base mb-1">Онлайн</h4>
                          <p className="text-xs text-gray-300">
                            Прямая трансляция
                          </p>
                          <p className="text-xs text-gray-400 mt-1.5">
                            Ссылка придет на почту
                          </p>
                        </div>
                        {formData.format === 'online' && (
                          <CheckCircle2 className="w-6 h-6 text-[#FFDB4D] flex-shrink-0" />
                        )}
                      </div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                disabled={!formData.format}
                className="w-full bg-gradient-to-r from-[#FFDB4D] to-[#FFE666] text-black font-bold py-5 px-8 rounded-xl text-base shadow-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all active:scale-95 flex items-center justify-center gap-3 mt-6"
              >
                Зарегистрироваться
                <Send className="w-5 h-5" />
              </button>

              {/* Helper text */}
              <p className="text-xs text-center text-gray-400 mt-4">
                Нажимая кнопку, вы соглашаетесь с политикой конфиденциальности
              </p>
            </form>
          )}
        </div>

        {/* Bottom decoration */}
        <div className="mt-6 text-center">
          <div className="flex items-center justify-center gap-2 text-xs text-gray-500">
            <div className="w-2 h-2 bg-[#FFDB4D] rounded-full"></div>
            <span>Осталось несколько шагов</span>
            <div className="w-2 h-2 bg-[#FFDB4D] rounded-full"></div>
          </div>
        </div>
      </div>
    </section>
  );
}
