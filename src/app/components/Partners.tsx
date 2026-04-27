export function Partners() {
  return (
    <section className="py-16 bg-white border-t border-b border-gray-100">
      <div className="container mx-auto px-6">
        <div className="text-center mb-12">
          <p className="text-sm uppercase tracking-wide text-gray-500 font-semibold mb-2">
            Организатор
          </p>
          <h3 className="text-3xl font-bold text-gray-900">Яндекс Реклама</h3>
        </div>

        <div className="flex justify-center">
          <div className="inline-flex items-center gap-4 bg-black px-12 py-8 rounded-3xl shadow-xl">
            <div className="flex items-center gap-3">
              <div className="w-16 h-16 bg-[#FFDB4D] rounded-2xl flex items-center justify-center">
                <svg className="w-10 h-10" viewBox="0 0 24 24" fill="black">
                  <path d="M20.93 3.06C20.93 1.92 20 1 18.86 1H5.14C4 1 3.07 1.92 3.07 3.06v17.88C3.07 22.08 4 23 5.14 23h13.72c1.14 0 2.07-.92 2.07-2.06V3.06zM8.5 17.5l3-5.5 3 5.5h-6z" />
                </svg>
              </div>
              <div className="text-white">
                <div className="text-3xl font-bold">Яндекс</div>
                <div className="text-sm text-gray-400">Реклама</div>
              </div>
            </div>
          </div>
        </div>

        <div className="mt-12 text-center">
          <p className="text-gray-600 max-w-2xl mx-auto leading-relaxed">
            Яндекс — ведущая технологическическая компания, которая создаёт интеллектуальные продукты и сервисы на основе машинного обучения
          </p>
        </div>
      </div>
    </section>
  );
}
