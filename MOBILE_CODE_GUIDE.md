# 💻 Мобильная версия - Руководство по коду

Полное руководство по всем мобильным компонентам с примерами кода.

---

## 🏗️ Архитектура

### Структура приложения

```
App.tsx
  └── ResponsiveApp.tsx
       ├── isMobile === true
       │    └── Мобильные компоненты
       └── isMobile === false
            └── Desktop компоненты
```

### Детекция мобильных устройств

```tsx
// ResponsiveApp.tsx
import { useState, useEffect } from 'react';

export function ResponsiveApp() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener('resize', checkMobile);
    return () => window.removeEventListener('resize', checkMobile);
  }, []);

  if (isMobile) {
    return <MobileVersion />;
  }

  return <DesktopVersion />;
}
```

**Ключевые моменты:**
- Breakpoint: 768px
- Проверка при mount и resize
- Cleanup в useEffect
- Плавное переключение

---

## 📱 Компоненты с полным кодом

### 1. MobileNavigation

**Полный код:**

```tsx
import { useState, useEffect } from 'react';
import { Menu, X, Heart, Home, Calendar, Users } from 'lucide-react';

export function MobileNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 30);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '#', label: 'Главная', icon: Home },
    { href: '#program', label: 'Программа', icon: Calendar },
    { href: '#registration', label: 'Регистрация', icon: Users },
  ];

  const closeMenu = () => setIsMobileMenuOpen(false);

  return (
    <>
      {/* Sticky header */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled
          ? 'bg-white/98 backdrop-blur-lg shadow-lg py-3'
          : 'bg-white/90 backdrop-blur-md py-4'
      }`}>
        <div className="container mx-auto px-4">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <a href="#" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-[#FFDB4D] rounded-full flex items-center justify-center">
                <Heart className="w-5 h-5 text-black fill-black" />
              </div>
              <div>
                <div className="font-bold text-base">Pet Day</div>
                <div className="text-[10px] text-gray-600">20.06.2025</div>
              </div>
            </a>

            {/* Quick CTA */}
            <a href="#registration" className="bg-[#FFDB4D] text-black px-5 py-2.5 rounded-lg font-bold text-sm active:scale-95 transition-all">
              Участвовать
            </a>

            {/* Menu button */}
            <button onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>
      </nav>

      {/* Overlay menu */}
      {isMobileMenuOpen && (
        <>
          <div className="fixed inset-0 bg-black/50 z-40" onClick={closeMenu}></div>
          <div className="fixed top-[72px] left-0 right-0 z-50 bg-white rounded-b-3xl shadow-2xl">
            <div className="p-6 space-y-2">
              {navLinks.map((link) => {
                const Icon = link.icon;
                return (
                  <a key={link.href} href={link.href} onClick={closeMenu} className="flex items-center gap-4 p-4 rounded-xl hover:bg-gray-50">
                    <Icon className="w-5 h-5" />
                    <span className="font-semibold">{link.label}</span>
                  </a>
                );
              })}
            </div>
          </div>
        </>
      )}
    </>
  );
}
```

**Используемые паттерны:**

1. **Sticky header:**
```tsx
className="fixed top-0 left-0 right-0 z-50"
```

2. **Scroll detection:**
```tsx
useEffect(() => {
  const handleScroll = () => setIsScrolled(window.scrollY > 30);
  window.addEventListener('scroll', handleScroll);
  return () => window.removeEventListener('scroll', handleScroll);
}, []);
```

3. **Overlay menu:**
```tsx
{isMobileMenuOpen && (
  <>
    <div className="fixed inset-0 bg-black/50" onClick={closeMenu}></div>
    <div className="fixed top-[72px] ...">Menu content</div>
  </>
)}
```

---

### 2. MobileHero

**Ключевые части:**

```tsx
export function MobileHero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center bg-gradient-to-br from-white via-[#FFFEF0] to-[#FFF9E0] pt-20 pb-8 px-4">
      {/* Background blur circles */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-10 left-0 w-64 h-64 bg-[#FFDB4D] rounded-full blur-3xl"></div>
      </div>

      <div className="w-full max-w-md mx-auto relative z-10 space-y-6">
        {/* Badge */}
        <div className="flex justify-center">
          <div className="bg-black text-white px-5 py-2.5 rounded-full inline-flex items-center gap-2">
            <div className="w-2 h-2 bg-[#FFDB4D] rounded-full animate-pulse"></div>
            <span className="text-xs font-semibold">20 июня 2025 • 11:00</span>
          </div>
        </div>

        {/* Title */}
        <div className="text-center space-y-2">
          <h1 className="text-5xl font-bold">Yandex</h1>
          <h1 className="text-6xl font-bold">
            <span className="text-[#FFDB4D] drop-shadow-lg">Pet Day</span>
          </h1>
        </div>

        {/* Image grid */}
        <div className="grid grid-cols-2 gap-3 py-4">
          <ImageWithFallback src="..." className="rounded-xl shadow-xl object-cover h-40 w-full" />
          <ImageWithFallback src="..." className="rounded-xl shadow-xl object-cover h-40 w-full" />
        </div>

        {/* CTA buttons */}
        <div className="space-y-3 pt-2">
          <a href="#registration" className="group bg-[#FFDB4D] text-black px-8 py-4 rounded-xl font-bold flex items-center justify-center gap-2 w-full active:scale-95 transition-all">
            Участвовать
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </a>
        </div>
      </div>
    </section>
  );
}
```

**Паттерны:**

1. **Вертикальная центровка:**
```tsx
className="min-h-screen flex items-center justify-center"
```

2. **Container с max-width:**
```tsx
<div className="w-full max-w-md mx-auto">
```

3. **Space-y для вертикальных отступов:**
```tsx
<div className="space-y-6">
```

4. **Active state для touch:**
```tsx
className="active:scale-95 transition-all"
```

---

### 3. Swipeable Gallery

**Полный функционал:**

```tsx
import { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export function MobilePetGallery() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Scroll to specific index
  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const container = scrollContainerRef.current;
      const scrollAmount = container.offsetWidth;

      if (direction === 'left') {
        container.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        setCurrentIndex(Math.max(0, currentIndex - 1));
      } else {
        container.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        setCurrentIndex(Math.min(images.length - 1, currentIndex + 1));
      }
    }
  };

  // Track scroll position
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const handleScroll = () => {
      const scrollPosition = container.scrollLeft;
      const itemWidth = container.offsetWidth;
      const newIndex = Math.round(scrollPosition / itemWidth);
      setCurrentIndex(newIndex);
    };

    container.addEventListener('scroll', handleScroll);
    return () => container.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div className="relative">
      {/* Scrollable container */}
      <div
        ref={scrollContainerRef}
        className="flex gap-4 overflow-x-scroll snap-x snap-mandatory scrollbar-hide"
        style={{ scrollbarWidth: 'none' }}
      >
        {images.map((image, index) => (
          <div key={index} className="flex-shrink-0 w-full snap-center">
            <img src={image.url} alt={image.alt} className="w-full" />
          </div>
        ))}
      </div>

      {/* Navigation arrows */}
      {currentIndex > 0 && (
        <button onClick={() => scroll('left')} className="absolute left-2 top-1/2 -translate-y-1/2 ...">
          <ChevronLeft />
        </button>
      )}

      {currentIndex < images.length - 1 && (
        <button onClick={() => scroll('right')} className="absolute right-2 top-1/2 -translate-y-1/2 ...">
          <ChevronRight />
        </button>
      )}

      {/* Dots indicator */}
      <div className="flex justify-center gap-2 mt-4">
        {images.map((_, index) => (
          <button
            key={index}
            onClick={() => {
              const container = scrollContainerRef.current;
              if (container) {
                container.scrollTo({ left: container.offsetWidth * index, behavior: 'smooth' });
              }
            }}
            className={`w-2 h-2 rounded-full transition-all ${
              index === currentIndex ? 'bg-[#FFDB4D] w-8' : 'bg-gray-300'
            }`}
          />
        ))}
      </div>
    </div>
  );
}
```

**Ключевые техники:**

1. **Snap scroll:**
```tsx
className="snap-x snap-mandatory"
// + на элементах:
className="snap-center"
```

2. **Hide scrollbar:**
```tsx
className="scrollbar-hide"
style={{ scrollbarWidth: 'none' }}

// В CSS:
.scrollbar-hide::-webkit-scrollbar {
  display: none;
}
```

3. **Tracking scroll:**
```tsx
const handleScroll = () => {
  const scrollPosition = container.scrollLeft;
  const itemWidth = container.offsetWidth;
  const newIndex = Math.round(scrollPosition / itemWidth);
  setCurrentIndex(newIndex);
};
```

4. **Smooth scroll to index:**
```tsx
container.scrollTo({
  left: container.offsetWidth * index,
  behavior: 'smooth'
});
```

---

### 4. Touch-Optimized Form

**Полный код регистрации:**

```tsx
export function MobileRegistration() {
  const [formData, setFormData] = useState({ name: '', email: '', format: '' });
  const [focusedField, setFocusedField] = useState<string | null>(null);

  return (
    <form className="space-y-5">
      {/* Input with focus state */}
      <div>
        <label className="block text-sm font-semibold mb-2">Имя</label>
        <input
          type="text"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          onFocus={() => setFocusedField('name')}
          onBlur={() => setFocusedField(null)}
          className={`w-full px-5 py-4 rounded-xl bg-white/10 border-2 text-white transition-all ${
            focusedField === 'name'
              ? 'border-[#FFDB4D] bg-white/15'
              : 'border-white/20'
          }`}
          placeholder="Ваше имя"
        />
      </div>

      {/* Radio cards */}
      <div>
        <label className="block text-sm font-semibold mb-3">Формат участия</label>
        <div className="space-y-3">
          <label className={`relative block cursor-pointer ${
            formData.format === 'offline' ? 'ring-2 ring-[#FFDB4D]' : ''
          }`}>
            <input
              type="radio"
              value="offline"
              checked={formData.format === 'offline'}
              onChange={(e) => setFormData({ ...formData, format: e.target.value })}
              className="sr-only"
            />
            <div className={`bg-white/10 border-2 rounded-xl p-4 active:scale-98 transition-all ${
              formData.format === 'offline'
                ? 'border-[#FFDB4D] bg-white/15'
                : 'border-white/20'
            }`}>
              <div className="flex items-start gap-3">
                <MapPin className="w-6 h-6 text-[#FFDB4D]" />
                <div className="flex-1">
                  <h4 className="font-bold text-base mb-1">Офлайн</h4>
                  <p className="text-xs text-gray-300">Москва, «Академия»</p>
                </div>
                {formData.format === 'offline' && (
                  <CheckCircle2 className="w-6 h-6 text-[#FFDB4D]" />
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
        className="w-full bg-gradient-to-r from-[#FFDB4D] to-[#FFE666] text-black font-bold py-5 rounded-xl active:scale-95 transition-all disabled:opacity-50"
      >
        Зарегистрироваться
      </button>
    </form>
  );
}
```

**Паттерны формы:**

1. **Крупные поля (py-4):**
```tsx
className="px-5 py-4 rounded-xl"
// 44px минимум для touch
```

2. **Focus state:**
```tsx
onFocus={() => setFocusedField('name')}
onBlur={() => setFocusedField(null)}

className={focusedField === 'name'
  ? 'border-[#FFDB4D] bg-white/15'
  : 'border-white/20'
}
```

3. **Custom radio:**
```tsx
<input type="radio" className="sr-only" />
<div className={`border-2 ${selected ? 'border-[#FFDB4D]' : 'border-white/20'}`}>
  {/* Visual representation */}
</div>
```

4. **Active scale:**
```tsx
className="active:scale-98 transition-all"
// Subtle feedback на touch
```

---

## 🎨 Общие паттерны

### 1. Container pattern

```tsx
<section className="py-16 px-4 bg-white">
  <div className="max-w-md mx-auto">
    {/* Content */}
  </div>
</section>
```

**Почему:**
- `py-16 px-4` — стандартные отступы
- `max-w-md` (448px) — читаемая ширина
- `mx-auto` — центрирование

### 2. Card pattern

```tsx
<div className="bg-white rounded-xl p-5 shadow-lg border border-gray-100 active:shadow-xl active:scale-98 transition-all">
  {/* Card content */}
</div>
```

**Элементы:**
- `rounded-xl` (12px) — мягкие углы
- `p-5` (20px) — комфортный padding
- `active:scale-98` — touch feedback

### 3. Button pattern

```tsx
<button className="bg-[#FFDB4D] text-black px-6 py-4 rounded-xl font-bold shadow-lg active:scale-95 transition-all flex items-center justify-center gap-2 w-full">
  <Icon className="w-5 h-5" />
  <span>Text</span>
</button>
```

**Спецификация:**
- Минимум `py-4` (≥44px height)
- `active:scale-95` для feedback
- `w-full` для легкого попадания
- Icon + text с `gap-2`

### 4. Spacing pattern

```tsx
{/* Vertical spacing */}
<div className="space-y-3">
  <Card />
  <Card />
  <Card />
</div>

{/* Horizontal spacing */}
<div className="flex gap-3">
  <Item />
  <Item />
</div>
```

**Шкала:**
- `gap-2` (8px) — плотно
- `gap-3` (12px) — стандарт
- `gap-4` (16px) — просторно

---

## 🚀 Оптимизации

### 1. Image optimization

```tsx
<ImageWithFallback
  src="https://images.unsplash.com/photo-xxx?w=600"
  //                                          ^^^^
  //                        Мобильная ширина
  alt="Description"
  className="w-full h-40 object-cover rounded-xl"
  loading="lazy"
/>
```

### 2. Lazy rendering

```tsx
const [isVisible, setIsVisible] = useState(false);

useEffect(() => {
  const observer = new IntersectionObserver(
    ([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
      }
    },
    { threshold: 0.1 }
  );

  if (ref.current) {
    observer.observe(ref.current);
  }

  return () => observer.disconnect();
}, []);

return (
  <div ref={ref}>
    {isVisible && <ExpensiveComponent />}
  </div>
);
```

### 3. Debounced resize

```tsx
useEffect(() => {
  let timeoutId: NodeJS.Timeout;

  const handleResize = () => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      setIsMobile(window.innerWidth < 768);
    }, 150);
  };

  window.addEventListener('resize', handleResize);
  return () => {
    clearTimeout(timeoutId);
    window.removeEventListener('resize', handleResize);
  };
}, []);
```

---

## 📊 Примеры использования

### Базовый компонент

```tsx
import { Heart } from 'lucide-react';

export function MobileCard() {
  return (
    <div className="max-w-md mx-auto px-4 py-6">
      <div className="bg-white rounded-xl p-5 shadow-lg active:shadow-xl active:scale-98 transition-all">
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 bg-[#FFDB4D] rounded-xl flex items-center justify-center">
            <Heart className="w-6 h-6 text-black" />
          </div>
          <div className="flex-1">
            <h3 className="text-lg font-bold mb-2">Title</h3>
            <p className="text-sm text-gray-600">Description text</p>
          </div>
        </div>
      </div>
    </div>
  );
}
```

### Список с анимацией

```tsx
const items = ['Item 1', 'Item 2', 'Item 3'];

return (
  <div className="space-y-3">
    {items.map((item, index) => (
      <div
        key={index}
        className="bg-white rounded-xl p-4 active:bg-gray-50 transition-colors"
        style={{
          animationDelay: `${index * 100}ms`
        }}
      >
        {item}
      </div>
    ))}
  </div>
);
```

### Accordion

```tsx
const [openIndex, setOpenIndex] = useState<number | null>(0);

return (
  <div className="space-y-3">
    {items.map((item, index) => (
      <div key={index} className="bg-white rounded-xl overflow-hidden">
        <button
          onClick={() => setOpenIndex(openIndex === index ? null : index)}
          className="w-full p-4 flex items-center justify-between"
        >
          <span className="font-bold">{item.question}</span>
          <ChevronDown className={`transition-transform ${
            openIndex === index ? 'rotate-180' : ''
          }`} />
        </button>
        <div className={`overflow-hidden transition-all duration-300 ${
          openIndex === index ? 'max-h-96' : 'max-h-0'
        }`}>
          <div className="p-4 pt-0 text-sm text-gray-600">
            {item.answer}
          </div>
        </div>
      </div>
    ))}
  </div>
);
```

---

## 🎯 Чеклист компонента

При создании нового мобильного компонента:

**Структура:**
- [ ] Container с `max-w-md mx-auto px-4`
- [ ] Вертикальная компоновка (`space-y-*`)
- [ ] Минимум вложенности DOM

**Touch:**
- [ ] Минимум 44px для кликабельных элементов
- [ ] `active:*` вместо `hover:*`
- [ ] Touch feedback (scale/bg change)

**Типографика:**
- [ ] Читаемый размер (≥14px)
- [ ] Достаточный line-height
- [ ] Контраст ≥4.5:1

**Performance:**
- [ ] Lazy loading для изображений
- [ ] Оптимизированные размеры изображений
- [ ] Минимум re-renders

**Адаптивность:**
- [ ] Работает на 360px
- [ ] Работает на 428px
- [ ] Landscape mode

---

## 📚 Справка по Tailwind

### Spacing

```
px-4  = 16px (padding-x)
py-16 = 64px (padding-y)
gap-3 = 12px (grid/flex gap)
space-y-3 = margin-bottom: 12px
```

### Sizing

```
w-full = width: 100%
h-40   = height: 160px
max-w-md = max-width: 448px
```

### Typography

```
text-xs   = 12px
text-sm   = 14px
text-base = 16px
text-lg   = 18px
text-xl   = 20px
text-4xl  = 36px
```

### Rounded

```
rounded-lg   = 8px
rounded-xl   = 12px
rounded-2xl  = 16px
rounded-full = 9999px
```

---

## ✅ Итог

Мобильная версия построена на:

1. **Адаптивных компонентах** — отдельные для mobile
2. **Touch-first подходе** — все оптимизировано для касаний
3. **Современных паттернах** — swipe, overlay, smooth scroll
4. **Высокой производительности** — lazy loading, оптимизация
5. **Консистентности** — единый дизайн-язык

Все компоненты готовы к использованию! 🚀📱
