import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Navigation } from "./Navigation";

const description = `
Головне меню сайту: пункти ведуть на розділи й сторінки.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`items\` | список \`{ label, href }\` | Projects, My services, About me, Contacts (секції головної) |
| \`activeHref\` | \`href\` одного з пунктів | немає активного |
| \`menuLabel\` | назва кнопки з трьох рисок для скрінрідера | \`Menu\` |
| \`brand\` | імʼя: зліва в смузі, вгорі бічної панелі | \`Mariia Basenko\` |

Решта атрибутів \`<nav>\` передаються як є (\`aria-label\` за замовчуванням \`Main\`).

### Варіанти

Варіант один, вигляд залежить від ширини екрана:

- **широкий** (від \`md\`): імʼя зліва (посилання на перший екран, \`/#cover\`), пункти в рядок праворуч, після них глобус (так само вимкнений).
- **вузький**: без смуги й фону, лише кнопка з трьох рисок справа вгорі. Меню відкривається **поверх** сторінки бічною панеллю праворуч: імʼя, глобус (перемикач мов), пункти, іконки соцмереж (\`SocialLinks\`). Глобус поки вимкнений (\`aria-disabled\`): другої мови немає, на натискання зʼявляється пояснення. Закривається клавішею Escape, повторним натисканням на кнопку, натисканням повз панель або вибором пункту. Після Escape фокус повертається на кнопку, якщо він був у меню.

Щоб побачити вузький екран, виберіть пристрій у **Viewport** у тулбарі над історією.

### Стани пункту

- **default**: текст \`text\`.
- **hover**: заливка \`glass\`, текст \`accent-hover\`.
- **active** (натискання): заливка \`glass-active\`, текст \`accent-active\`.
- **focus**: контур \`accent\` з відступом від краю на фоні \`surface\`, контраст вище за 3:1. Видно під час роботи з клавіатури: натисніть Tab.
- **активний пункт** (поточна сторінка чи розділ): текст \`accent\` і товсте підкреслення, тож різниця видно не лише за кольором. Має \`aria-current="page"\`. Перемикається в Controls (\`activeHref\`).

### Токени

- Кольори: \`surface\`, \`line\`, \`text\`, \`accent\`, \`accent-hover\`, \`accent-active\`, \`glass\`, \`glass-active\`.
- Текст: \`text-button\`, шрифт \`font-ui\`, у бічній панелі \`font-body\`; імʼя \`font-script text-signature\`.
- Кути: \`rounded-control\`.
- Тінь: \`shadow-raised\` (бічна панель на вузькому екрані).
- Відступи: кроки 2, 3, 4, 8.

### Коли використовувати

- Один раз угорі сторінки, як головне меню сайту.

### Коли не використовувати

- Для дії на сторінці чи у формі: це \`Button\`.
- Для посилань усередині тексту чи картки.

### Як брати в код

\`\`\`tsx
import { Navigation } from "@/components/Navigation";

<Navigation activeHref="/#works" />
\`\`\`
`;

const meta = {
  title: "Components/Navigation",
  component: Navigation,
  tags: ["autodocs"],
  parameters: {
    layout: "fullscreen",
    docs: { description: { component: description } },
  },
  argTypes: {
    activeHref: {
      name: "activeHref",
      control: {
        type: "select",
        labels: {
          "": "немає",
          "/#works": "Projects",
          "/#services": "My services",
          "/#about": "About me",
          "/#contact": "Contacts",
        },
      },
      options: ["", "/#works", "/#services", "/#about", "/#contact"],
    },
    items: { control: false },
    menuLabel: { control: false },
    brand: { control: false },
  },
  args: { activeHref: "/#works" },
  // Контент під меню показує, що відкрите меню лягає поверх і нічого не зсуває.
  render: (args) => (
    <div className="paper-grid">
      <Navigation {...args} />
      <div className="flex flex-col gap-4 p-8 font-body text-note text-text">
        <p>Контент сторінки під меню.</p>
        <p>Коли меню відкрите на вузькому екрані, цей текст лишається на місці.</p>
        <p>Закрийте меню клавішею Escape.</p>
        <p>Широкий екран показує всі пункти в рядок.</p>
      </div>
    </div>
  ),
} satisfies Meta<typeof Navigation>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
