@AGENTS.md

# Портфоліо-система

## Стек

- Next.js (App Router), TypeScript, Tailwind CSS.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel), тому перед пушем питай мене.

## Токени

Усі токени в `@theme` у `src/app/globals.css`. Назви за роллю, не за кольором. Значення мобільні, десктоп перекриває `@media (min-width: 48rem)`. Шрифти підключені через `next/font` у `src/app/fonts.ts`. Стандартні кольори, розміри тексту й радіуси Tailwind скинуті, тож використовуй лише ці.

- **Кольори (`--color-*`):** `canvas-start`, `canvas-mid`, `canvas-end` (десктоп), `canvas-mobile-start`, `canvas-mobile-mid`, `canvas-mobile-low`, `canvas-mobile-end`, `surface`, `paper`, `grid-line`, `line-decor`, `line`, `line-field`, `line-field-hover`, `accent`, `accent-hover`, `accent-active`, `on-accent`, `glass`, `glass-hover`, `glass-active`, `text`, `text-muted`, `danger`, `shadow`.
- **Градієнти фону (`--background-image-*`):** `canvas-desktop`, `canvas-mobile`.
- **Текст (`--text-*`, з `--line-height`, `--letter-spacing`, `--font-weight`):** `display`, `script`, `signature`, `note`, `button`, `cta`.
- **Шрифти (`--font-*`):** `display` (Italiana), `script` (Birthstone), `body` (Inter), `ui` (Roboto). Italiana і Birthstone без кирилиці, тільки latin.
- **Радіуси (`--radius-*`):** `control` (6px, кнопки й поля), `card` (0px).
- **Тіні (`--shadow-*`):** `raised` (підняті елементи, кнопки; колір `shadow`).
- **Нахил (`--rotate-*`):** `ribbon` (7°, стрічки головної кнопки), `card` (3°, картка роботи).
- **Пропорції (`--aspect-*`):** `cover`, `polaroid`, `polaroid-photo`, `torn-title`, `note`, `notebook`, `sticker`, `tape`.
- **Паперовий фон:** клас `paper-grid` (клітинка `--spacing-grid-cell`, 72px, лінії `grid-line`).
- **Лише для сторінок, не для компонентів:** `--container-page` (ширина контенту), `--spacing-section` (відстань між секціями).
- **Відступи:** окремих токенів немає, лише кроки Tailwind 2, 3, 4, 6, 8, 12 (8, 12, 16, 24, 32, 48 px), наприклад `p-4`.

## Компоненти

Лежать у `src/components/`, історія поруч (`*.stories.tsx`). Повний опис пропсів і станів: сторінка docs у Storybook.

- **Button** (`@/components/Button`): дія на сторінці чи у формі. `variant`: `primary` (головна), `secondary` або `text` (підкреслений текст без плашки, як «View project» на картці); `size`: `md`, `lg`; `disabled` разом із `disabledReason`. Для переходу на іншу сторінку не брати.
- **FormField** (`@/components/FormField`): текстове поле з підписом, один рядок. `label` обов'язковий; `error` разом з `errorText`; `disabled`; решта атрибутів `<input>` як є.
- **WorkCard** (`@/components/WorkCard`): картка роботи, уся є посиланням на кейс. `cover` (з `src/assets`), `category` (рукописна, лише латиниця), `title`, `href` обов'язкові; `linkLabel`; `tilt`: `left` або `right`. Класти на `paper-grid`, кнопку під картками ставити у звичайному потоці.
- **Navigation** (`@/components/Navigation`): головне меню сайту, один раз угорі сторінки. `items` (список `{ label, href }`, за замовчуванням About, Skills, Works, Contact), `activeHref` (`href` активного пункту), `menuLabel`. На вузькому екрані згортається в кнопку; відкрите меню лежить поверх контенту й закривається Escape.

## Правила

Заповнимо далі.

## Посилання

- План сайту: `docs/plan.md`
