import { useState } from 'react';
import { CheckCircle2, MapPin, Monitor, Send } from 'lucide-react';

export function Registration() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    format: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section id="registration" className="py-24 bg-gradient-to-br from-gray-900 to-black text-white relative overflow-hidden">
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 right-10 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 left-10 w-96 h-96 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-5xl md:text-6xl font-bold mb-6">Присоединяйтесь</h2>
            <div className="w-24 h-1.5 bg-[#FFDB4D] mx-auto rounded-full mb-4"></div>
            <p className="text-xl text-gray-300">
              Зарегистрируйтесь прямо сейчас и получите доступ к конференции
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-lg rounded-2xl md:rounded-3xl p-6 md:p-12 border border-white/20 shadow-2xl">
            {submitted ? (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-20 h-20 bg-[#FFDB4D] rounded-full mb-6 animate-bounce">
                  <CheckCircle2 className="w-10 h-10 text-black" />
                </div>
                <h3 className="text-3xl font-bold mb-4">Спасибо за регистрацию!</h3>
                <p className="text-gray-300 text-lg">
                  Мы отправили подтверждение на вашу почту
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-semibold mb-2 text-gray-200">
                    Имя
                  </label>
                  <input
                    type="text"
                    id="name"
                    required
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB4D] focus:border-transparent transition-all"
                    placeholder="Ваше имя"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-semibold mb-2 text-gray-200">
                    Почта
                  </label>
                  <input
                    type="email"
                    id="email"
                    required
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="w-full px-6 py-4 rounded-xl bg-white/10 border border-white/20 text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-[#FFDB4D] focus:border-transparent transition-all"
                    placeholder="your@email.com"
                  />
                </div>

                <div>
                  <label className="block text-sm font-semibold mb-3 text-gray-200">
                    Выберите формат участия
                  </label>
                  <div className="grid md:grid-cols-2 gap-4">
                    <label
                      className={`relative cursor-pointer group ${
                        formData.format === 'offline' ? 'ring-2 ring-[#FFDB4D]' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="format"
                        value="offline"
                        checked={formData.format === 'offline'}
                        onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                        className="sr-only"
                      />
                      <div className="bg-white/10 border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all group-hover:border-[#FFDB4D]">
                        <MapPin className="w-8 h-8 text-[#FFDB4D] mb-3" />
                        <h4 className="font-bold text-lg mb-2">Офлайн</h4>
                        <p className="text-sm text-gray-300">
                          Количество мест ограничено
                        </p>
                      </div>
                      {formData.format === 'offline' && (
                        <div className="absolute top-3 right-3">
                          <div className="w-6 h-6 bg-[#FFDB4D] rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-black" />
                          </div>
                        </div>
                      )}
                    </label>

                    <label
                      className={`relative cursor-pointer group ${
                        formData.format === 'online' ? 'ring-2 ring-[#FFDB4D]' : ''
                      }`}
                    >
                      <input
                        type="radio"
                        name="format"
                        value="online"
                        checked={formData.format === 'online'}
                        onChange={(e) => setFormData({ ...formData, format: e.target.value })}
                        className="sr-only"
                      />
                      <div className="bg-white/10 border border-white/20 rounded-xl p-6 hover:bg-white/20 transition-all group-hover:border-[#FFDB4D]">
                        <Monitor className="w-8 h-8 text-[#FFDB4D] mb-3" />
                        <h4 className="font-bold text-lg mb-2">Онлайн</h4>
                        <p className="text-sm text-gray-300">
                          Пришлем ссылку на трансляцию на почту за час до начала
                        </p>
                      </div>
                      {formData.format === 'online' && (
                        <div className="absolute top-3 right-3">
                          <div className="w-6 h-6 bg-[#FFDB4D] rounded-full flex items-center justify-center">
                            <CheckCircle2 className="w-4 h-4 text-black" />
                          </div>
                        </div>
                      )}
                    </label>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={!formData.format}
                  className="w-full bg-[#FFDB4D] text-black font-bold py-5 px-8 rounded-xl text-lg shadow-xl hover:bg-[#FFE666] disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-300 flex items-center justify-center gap-3 group hover:scale-105"
                >
                  Зарегистрироваться
                  <Send className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
