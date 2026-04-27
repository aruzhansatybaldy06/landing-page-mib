# 📱 Yandex Pet Day — Мобильная версия

Полноценная, оптимизированная версия лендинга для мобильных устройств с нативным UX.

---

## 🎯 Целевые устройства

- **iPhone:** SE, 12/13/14/15 Mini, 12/13/14/15 Pro
- **Android:** Samsung Galaxy S-серия, Pixel, OnePlus
- **Минимальная ширина:** 360px
- **Оптимальная ширина:** 375px - 428px

---

## ✨ Ключевые особенности

### 🎨 Адаптивный дизайн

**Автоматическое переключение:**
- Desktop (≥768px) → Полная версия с сетками и hover-эффектами
- Mobile (<768px) → Оптимизированная мобильная версия

**Компонент ResponsiveApp:**
```tsx
// Автоматически выбирает нужную версию
<ResponsiveApp />
```

### 📐 Вертикальная компоновка

Все секции оптимизированы для вертикального скролла:
- ✅ Hero с центрированным контентом
- ✅ Benefits в одну колонку
- ✅ Stats в сетке 2×2
- ✅ Speakers по одному
- ✅ Schedule без боковой линии
- ✅ Gallery со свайпами

### 👆 Touch-First интерфейс

**Увеличенные зоны касания:**
- Минимальный размер кнопок: 44×44px
- Отступы между элементами: ≥12px
- Active states вместо hover

**Touch-эффекты:**
```tsx
// active:scale-95 для тактильности
className="active:scale-95 transition-all"

// active:bg-gray-100 для feedback
className="active:bg-gray-100 transition-colors"
```

---

## 🧩 Мобильные компоненты

### 1. MobileNavigation

**Особенности:**
- Sticky header с минимальной высотой
- Компактный логотип (40×40px)
- Quick CTA кнопка всегда видна
- Hamburger меню с overlay
- Smooth backdrop blur

**Код:**
```tsx
<MobileNavigation />
```

**Размеры:**
- Header height: 64px (scrolled: 60px)
- Logo size: 40×40px
- Button: 44×36px

### 2. MobileHero

**Оптимизации:**
- Вертикальная компоновка
- Заголовок разделен на 2 строки
- Изображения в сетке 2×2
- Карточки форматов в одну колонку
- Крупные CTA кнопки (44px height)

**Код:**
```tsx
<MobileHero />
```

**Размеры:**
- Title: 48px / 60px
- Images: aspect-square, h-40
- Buttons: py-4 (full width)

### 3. MobileBenefits

**Структура:**
- Карточки с горизонтальной компоновкой
- Иконка слева (56×56px)
- Текст справа
- Градиентная полоска сверху

**Код:**
```tsx
<MobileBenefits />
```

**Особенности:**
- active:scale-98 для feedback
- Цветные градиенты для категоризации
- Компактные отступы (p-5)

### 4. MobileStats

**Дизайн:**
- Сетка 2×2 для 4 метрик
- Крупные числа (3xl)
- Иконки в желтых квадратах
- Темный фон с blur-эффектами

**Код:**
```tsx
<MobileStats />
```

**Размеры:**
- Cards: p-5, rounded-2xl
- Icons: 48×48px
- Value: text-3xl

### 5. MobileSpeakers

**Особенности:**
- Полноэкранные карточки
- Вертикальная прокрутка
- Крупные фото (h-64)
- Badge с ролью
- Градиент overlay

**Код:**
```tsx
<MobileSpeakers />
```

**Детали:**
- Image height: 256px
- Gradient: from-black/90 to-transparent
- Badge: absolute, top-4, left-4

### 6. MobileSchedule

**Формат:**
- Компактные карточки
- Иконка + время + описание
- Highlight для ключевых событий
- Без вертикальной timeline

**Код:**
```tsx
<MobileSchedule />
```

**Акценты:**
- Keynote: черный фон, желтая полоска
- Networking: серый фон
- Icons: 48×48px

### 7. MobilePetGallery

**Интерактивность:**
- Swipeable carousel
- Навигация стрелками
- Dots indicator
- snap-scroll для плавности

**Код:**
```tsx
<MobilePetGallery />
```

**Функции:**
- Horizontal scroll с snap
- Auto-update current index
- Touch-friendly navigation
- Dots для быстрой навигации

**Технические детали:**
```tsx
// Snap scroll
className="snap-x snap-mandatory"

// Hide scrollbar
style={{ scrollbarWidth: 'none' }}

// Smooth scroll
behavior: 'smooth'
```

### 8. MobileRegistration

**UX-оптимизации:**
- Крупные поля ввода (py-4)
- Визуальный focus state
- Radio cards с полным описанием
- Иконки для форматов
- Disabled state до выбора

**Код:**
```tsx
<MobileRegistration />
```

**Фишки:**
- Border-2 для лучшей видимости
- Transition на focus
- Success animation
- Helper text внизу

**Форма:**
```tsx
// Focus state
focusedField === 'email'
  ? 'border-[#FFDB4D] bg-white/15'
  : 'border-white/20'

// Radio cards
<label className={formData.format === 'offline' ? 'ring-2 ring-[#FFDB4D]' : ''}>
```

### 9. MobileFAQ

**Простота:**
- Accordion без лишних элементов
- Крупные кнопки
- Плавная анимация
- Компактный текст

**Код:**
```tsx
<MobileFAQ />
```

**Анимация:**
```tsx
// Smooth expand/collapse
className={`transition-all duration-300 ${
  openIndex === index ? 'max-h-96' : 'max-h-0'
}`}
```

### 10. MobileFooter

**Информация:**
- Компактная компоновка
- Карточки с деталями
- Минимум элементов
- Центрирование

**Код:**
```tsx
<MobileFooter />
```

---

## 🎨 Дизайн-система (Mobile)

### Типографика

```css
/* Заголовки */
h1: text-4xl (36px) - Hero title
h2: text-4xl (36px) - Section headers
h3: text-base (16px) - Card titles
body: text-sm (14px) - Descriptions
small: text-xs (12px) - Helper text

/* Line height */
leading-tight: 1.25
leading-relaxed: 1.625
```

### Spacing

```css
/* Container */
max-w-md (448px) - Main container
px-4 (16px) - Horizontal padding
py-16 (64px) - Section vertical

/* Components */
gap-3 (12px) - Between cards
gap-4 (16px) - Between sections
space-y-3 - Vertical stack

/* Touch targets */
min-h-11 (44px) - Buttons
p-4 (16px) - Card padding
```

### Border Radius

```css
rounded-xl: 12px - Cards
rounded-2xl: 16px - Large cards
rounded-full: 9999px - Pills, badges
```

### Shadows

```css
shadow-sm - Subtle elevation
shadow-lg - Medium elevation
shadow-xl - High elevation
shadow-2xl - Maximum elevation
```

---

## 🚀 Performance оптимизация

### 1. Lightweight компоненты

**Без лишних элементов:**
- Упрощенная структура DOM
- Минимум вложенных div
- Оптимизированные изображения

### 2. Touch optimizations

**Быстрый отклик:**
```tsx
// active вместо hover
className="active:scale-95"

// Transition только на transform/opacity
transition-all duration-300
```

### 3. Lazy loading

**Изображения:**
```tsx
<ImageWithFallback
  src="url?w=600" // Мобильная ширина
  loading="lazy"
/>
```

### 4. Smooth scroll

**Snap points:**
```tsx
className="snap-x snap-mandatory"
// Автоматическое выравнивание
```

---

## 📊 Метрики

### Performance targets

- **FCP:** < 1.5s
- **LCP:** < 2.0s
- **FID:** < 50ms
- **CLS:** < 0.05

### Mobile-specific

- **Tap target size:** ≥44×44px ✅
- **Text legibility:** ≥14px ✅
- **Contrast ratio:** ≥4.5:1 ✅
- **Touch delay:** <100ms ✅

---

## 🎯 UX-паттерны

### 1. Thumb-friendly зоны

**Безопасные зоны для касания:**
```
┌─────────────────┐
│   Safe zone     │ <- Top 25%
│                 │
│   Optimal       │ <- Middle 50% (thumb zone)
│                 │
│   Safe zone     │ <- Bottom 25%
└─────────────────┘
```

**Размещение:**
- CTA кнопки: в thumb zone
- Навигация: сверху (sticky)
- Важные действия: снизу или центр

### 2. Swipe gestures

**Gallery:**
- ← Swipe left: следующее фото
- → Swipe right: предыдущее фото
- Dots: быстрая навигация

### 3. Progressive disclosure

**Информация по требованию:**
- FAQ: accordion (закрыто по умолчанию)
- Menu: hamburger (скрыто)
- Details: expandable cards

### 4. Visual feedback

**Все интерактивные элементы:**
```tsx
// Кнопки
active:scale-95

// Карточки
active:shadow-lg

// Inputs
focus:border-[#FFDB4D]
```

---

## 🔧 Технические детали

### Viewport meta

```html
<meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=5">
```

### Touch action

```css
/* Prevent double-tap zoom на кнопках */
.button {
  touch-action: manipulation;
}
```

### Safe area insets

```css
/* iOS notch support */
padding-bottom: env(safe-area-inset-bottom);
```

---

## 📱 Тестирование

### Устройства для тестирования

**iOS:**
- iPhone SE (375×667)
- iPhone 12/13 Mini (375×812)
- iPhone 12/13/14 Pro (390×844)
- iPhone 14 Pro Max (428×926)

**Android:**
- Samsung Galaxy S21 (360×800)
- Pixel 5 (393×851)
- OnePlus 9 (412×915)

### Chrome DevTools

```
1. Open DevTools (F12)
2. Toggle device toolbar (Ctrl+Shift+M)
3. Select device:
   - iPhone SE: 375×667
   - Pixel 5: 393×851
   - Galaxy S20: 360×800
```

### Тестовые сценарии

**Навигация:**
- [ ] Open menu
- [ ] Click on link
- [ ] Scroll to section
- [ ] Close menu

**Формы:**
- [ ] Focus input
- [ ] Select radio
- [ ] Submit form
- [ ] See success state

**Gallery:**
- [ ] Swipe left/right
- [ ] Click arrows
- [ ] Tap dots
- [ ] Check smooth scroll

**General:**
- [ ] Scroll performance
- [ ] Touch target sizes
- [ ] Text readability
- [ ] Image loading

---

## 🎓 Best practices

### 1. Минимализм

**Упрощайте:**
- Меньше текста
- Крупнее элементы
- Больше whitespace

### 2. Приоритизация

**Важное наверх:**
- CTA в первом экране
- Ключевая информация видна
- Детали по требованию

### 3. Быстрая загрузка

**Оптимизация:**
- Сжатые изображения
- Критический CSS inline
- Lazy loading

### 4. Тестирование на реальных устройствах

**Не только DevTools:**
- Реальные touch события
- Реальная производительность
- Реальный user experience

---

## 📦 Файловая структура

```
src/app/components/
├── Mobile компоненты:
│   ├── MobileNavigation.tsx       # Навигация
│   ├── MobileHero.tsx             # Главный экран
│   ├── MobileBenefits.tsx         # Преимущества
│   ├── MobileStats.tsx            # Статистика
│   ├── MobileSpeakers.tsx         # Спикеры
│   ├── MobileSchedule.tsx         # Программа
│   ├── MobilePetGallery.tsx       # Галерея со свайпами
│   ├── MobileRegistration.tsx     # Форма регистрации
│   ├── MobileFAQ.tsx              # Вопрос-ответ
│   └── MobileFooter.tsx           # Футер
│
├── Desktop компоненты:
│   ├── Navigation.tsx
│   ├── Hero.tsx
│   ├── Benefits.tsx
│   ├── Stats.tsx
│   ├── Speakers.tsx
│   ├── Schedule.tsx
│   ├── PetGallery.tsx
│   ├── Registration.tsx
│   ├── FAQ.tsx
│   ├── Partners.tsx
│   └── Footer.tsx
│
├── Shared:
│   ├── ScrollToTop.tsx            # Общая кнопка
│   ├── AnimateOnScroll.tsx        # Общие анимации
│   └── ResponsiveApp.tsx          # Переключатель версий
│
└── App.tsx                         # Точка входа
```

---

## 🚀 Использование

### Автоматическое переключение

```tsx
// В App.tsx
import { ResponsiveApp } from './components/ResponsiveApp';

export default function App() {
  return <ResponsiveApp />;
}
```

### Ручное управление

```tsx
// Если нужно явно выбрать версию
import { MobileNavigation } from './components/MobileNavigation';
// ... other mobile components

// Рендерить только мобильную версию
<div className="mobile-only">
  <MobileNavigation />
  <MobileHero />
  {/* ... */}
</div>
```

---

## 🎨 Кастомизация

### Изменение breakpoint

```tsx
// В ResponsiveApp.tsx
const checkMobile = () => {
  setIsMobile(window.innerWidth < 1024); // Было 768
};
```

### Собственные стили

```tsx
// Добавить в theme.css
@media (max-width: 767px) {
  :root {
    --mobile-padding: 1rem;
    --mobile-font-base: 14px;
  }
}
```

---

## 📊 Сравнение Desktop vs Mobile

| Параметр | Desktop | Mobile |
|----------|---------|--------|
| Container | 1440px | 448px (max-md) |
| Padding | 24px | 16px |
| Font base | 16px | 14-16px |
| Button height | 48px | 44px |
| Grid | 2-3 cols | 1 col |
| Hover | Yes | No (active) |
| Navigation | Horizontal | Hamburger |
| Gallery | Grid | Swipe |
| Forms | Inline | Stacked |

---

## ✅ Checklist запуска

**Перед деплоем:**

- [ ] Тестирование на iPhone SE (минимальная ширина)
- [ ] Тестирование на больших Android (максимальная ширина)
- [ ] Проверка всех touch-зон (≥44px)
- [ ] Проверка readability текста
- [ ] Lighthouse audit (mobile) >90
- [ ] Проверка swipe-жестов в Gallery
- [ ] Тест форм на реальной клавиатуре
- [ ] Проверка sticky navigation
- [ ] Тест в портретной и ландшафтной ориентации
- [ ] Проверка safe area insets (iOS notch)

---

## 🎯 Итог

Мобильная версия Yandex Pet Day — это:

✅ **Полноценный опыт** — не урезанная версия  
✅ **Touch-first дизайн** — оптимизировано для касаний  
✅ **Высокая производительность** — быстрая загрузка и отклик  
✅ **Нативный UX** — ощущается как мобильное приложение  
✅ **Адаптивность** — работает на всех размерах  
✅ **Современные паттерны** — swipes, overlays, smooth animations  

**Результат:** Конверсионный лендинг, который отлично работает на мобильных устройствах! 📱✨
