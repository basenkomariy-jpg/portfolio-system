@AGENTS.md

# Портфоліо-система

## Проєкт і стек

- Сайт-портфоліо UI/UX-дизайнерки для освітніх проєктів.
- Next.js 16 (App Router), React 19, TypeScript, Tailwind CSS 4, Storybook 11.
- Токени: блок `@theme` у `src/app/globals.css`, єдине джерело значень. Назви за роллю, не за кольором.
- Mobile-first: значення в `@theme` мобільні, десктопні перекриття в `@media (min-width: 48rem)` там само.

## Робота з Git

- Уся робота йде в гілці `main`.
- Нових гілок не створюй, поки я прямо не попрошу.
- Пуш у `main` публікує сайт (Vercel), тому перед пушем питай мене.

## Кольори

Стандартну палітру Tailwind скинуто. Токен `--color-X` дає класи `bg-X`, `text-X`, `border-X`, `outline-X` (наприклад, `bg-accent`, `text-text-muted`).

| Токен | Для чого |
| --- | --- |
| `canvas-start` | верх градієнта фону на десктопі, колір паперу в `paper-grid` |
| `canvas-mid` | середина градієнта на десктопі |
| `canvas-end` | низ градієнта на десктопі |
| `canvas-mobile-start` | верх мобільного градієнта |
| `canvas-mobile-mid` | середина мобільного градієнта |
| `canvas-mobile-low` | темна точка мобільного градієнта |
| `canvas-mobile-end` | світлий низ мобільного градієнта |
| `surface` | картки, аркуш блокнота, фон меню й поля форми |
| `paper` | білий папір картки роботи |
| `grid-line` | лінії клітинок паперового фону |
| `line-decor` | біла рамка полароїда, лише декор |
| `line` | розділювачі, рамки карток і вимкнених елементів |
| `line-field` | межа поля форми й вторинної кнопки |
| `line-field-hover` | межа поля при наведенні |
| `accent` | головна кнопка, текстові посилання, контур фокуса |
| `accent-hover` | акцент при наведенні |
| `accent-active` | акцент при натисканні |
| `on-accent` | текст на акценті |
| `glass` | заливка вторинних кнопок, скотч на картці |
| `glass-hover` | та сама заливка при наведенні |
| `glass-active` | та сама заливка при натисканні |
| `text` | основний текст |
| `text-muted` | приглушений текст, плейсхолдери, disabled |
| `danger` | текст помилки й межа поля з помилкою |
| `shadow` | колір тіней |

Фон сторінки бери готовим градієнтом, а не окремими стопами: `bg-canvas-mobile md:bg-canvas-desktop`.

## Типографіка

Шрифти підключені через `next/font` у `src/app/fonts.ts`. Стандартні розміри Tailwind скинуто. Клас `text-*` уже несе висоту рядка, трекінг і жирність; десктопний розмір вмикається сам, без `md:`.

| Клас | Мобільний / десктоп | Шрифт | Для чого |
| --- | --- | --- | --- |
| `text-display` | 38 / 96 px | `font-display` | заголовок «Portfolio» |
| `text-script` | 32 / 48 px | `font-script` | назва ролі, категорія картки |
| `text-signature` | 24 / 36 px | `font-script` | підпис під фото |
| `text-note` | 14 / 28 px | `font-body` | текст нотатки, назва роботи |
| `text-button` | 16 / 22 px | `font-ui` | кнопки, меню, поля форми |
| `text-cta` | 24 / 32 px | `font-ui` | головна кнопка |

- `font-display` Italiana, `font-script` Birthstone: без кирилиці, лише латиниця.
- `font-body` Inter (300), `font-ui` Roboto (200): латиниця й кирилиця.

## Відступи, радіуси й пропорції

- Відступи в компонентах: 8, 12, 16, 24, 32 px, тобто `p-2`, `p-3`, `gap-4`, `py-6`, `px-8`. Окремих токенів відступів немає.
- Лише для сторінок: `max-w-page` (ширина контенту, 1200 px), `gap-section` (між секціями, 64 / 96 px).
- Радіуси: `rounded-control` (6 px, кнопки й поля), `rounded-card` (прямі кути, картки).
- Пропорції: `aspect-cover` (обкладинка роботи), `aspect-polaroid` (рамка полароїда), `aspect-polaroid-photo` (фото в ній), `aspect-torn-title` (аркуш під «Portfolio»), `aspect-note` (нотатка), `aspect-notebook` (блокнот-фон), `aspect-sticker` (стікер, лише десктоп), `aspect-tape` (скотч).
- Тінь: `shadow-raised`. Нахил: `rotate-ribbon`, `-rotate-ribbon` (стрічки кнопки, полароїд), `rotate-card`, `-rotate-card` (картка, нотатка).
- Паперовий фон у клітинку 72 px: клас `paper-grid`.

## Компоненти

Лежать у `src/components/`, історія поруч (`*.stories.tsx`, `Components/<Назва>`). Імпорт: `@/components/<Назва>`.

### Button

Дія на сторінці чи у формі. Для переходу на іншу сторінку не брати.

- `variant`: `primary` (головна, зі стрічками), `secondary` (плашка `bg-glass`), `text` (підкреслений текст).
- `size`: `md`, `lg`; за замовчуванням `lg` для `primary`, `md` для решти.
- Стани: default, hover, active, focus-visible, disabled (`disabled` + `disabledReason`).

### FormField

Однорядкове текстове поле з підписом.

- `label` обовʼязковий; `error`, `errorText`; решта атрибутів `<input>` як є.
- Стани: default, hover, focus-visible, error, disabled (помилка на вимкненому полі не показується).

### WorkCard

Картка роботи, уся є посиланням на кейс. Класти на `paper-grid`.

- `cover` (імпорт з `src/assets`), `category` (лише латиниця), `title`, `href` обовʼязкові; `coverAlt`, `linkLabel`.
- `tilt`: `left` (за замовчуванням), `right`.
- Стани: default, hover, active, focus-visible. Disabled немає.

### Navigation

Головне меню, один раз угорі сторінки.

- `items` (`{ label, href }`, за замовчуванням About, Skills, Works, Contact), `activeHref`, `menuLabel`.
- Вузький екран: меню згортається в кнопку, відкрите лежить поверх контенту, закривається Escape.
- Стани пунктів: default, hover, active, focus-visible, поточна сторінка (`aria-current`). Disabled немає.

`buttonStyles.ts` (`textLook`): спільний вигляд текстової кнопки для Button і WorkCard. `src/app/SectionButton.tsx`: обгортка Button для прокрутки до секції.

## Правила

- Кольори, розміри тексту, радіуси й пропорції бери тільки з токенів.
- Класів, яких немає в `@theme` (`text-white`, `bg-black`, `text-sm`, `rounded-lg` тощо), не використовуй: вони мовчки не працюють.
- Відступи в компонентах тільки з кроків 8, 12, 16, 24, 32 px (числа 2, 3, 4, 6, 8 у класах).
- `max-w-page` і `gap-section` тільки на сторінках, не в компонентах.
- Довільні значення в квадратних дужках (`p-[13px]`, `h-[150px]`, `text-[#...]`) заборонені.
- Нові кольори не додавай; hex і rgb поза `@theme` не пиши.
- Бери готові компоненти, а не створюй нові.
- Кожен інтерактивний елемент має стани default, hover, focus, disabled, а поле форми ще й помилку.
- Вимкнена кнопка: через `aria-disabled` (проп `disabled` у Button) з поясненням `disabledReason`.
- Картинки лежать у `src/assets` і імпортуються в код.
- Після змін у компоненті в тому ж кроці онови його історію й документацію в Storybook.
- Після змін у `@theme` онови `src/stories/Tokens.mdx` і цей файл.

## Посилання

- План сайту: [docs/plan.md](docs/plan.md)
- Storybook: локально http://localhost:6006 (`npm run storybook`); сторінка токенів `src/stories/Tokens.mdx` (`Foundations/Tokens`).
