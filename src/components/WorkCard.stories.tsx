import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import edutime from "@/assets/work-edutime.jpg";
import kindergarten from "@/assets/work-kindergarten.jpg";
import { Button } from "./Button";
import { WorkCard } from "./WorkCard";

const description = `
Картка роботи дизайн-системи портфоліо: білий аркуш, приклеєний скотчем, з обкладинкою, типом роботи й назвою. Веде на сторінку кейсу.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`cover\` | імпортована картинка з \`src/assets\` | обов'язковий |
| \`coverAlt\` | опис картинки | порожній (декоративна) |
| \`category\` | тип роботи, лише латиниця | обов'язковий |
| \`title\` | назва роботи | обов'язковий |
| \`linkLabel\` | напис внизу картки | \`View project\` |
| \`tilt\` | \`left\`, \`right\` | \`left\` |
| \`href\` | адреса сторінки кейсу | обов'язковий |

Решта атрибутів посилання (\`next/link\`) передаються як є.

### Варіанти

- **tilt left** / **tilt right**: нахил аркуша. Сусідні картки нахиляйте в різні боки.

### Стани

- **default**: аркуш \`paper\`, скотч \`glass\`.
- **hover**: тінь \`shadow-raised\`, напис внизу отримує заливку \`glass\` і колір \`accent-hover\`.
- **active** (натискання): аркуш стає \`surface\` і втрачає тінь, напис отримує \`glass-active\` і \`accent-active\`.
- **focus**: контур \`accent\` всередині білих полів, видно лише під час роботи з клавіатури. Натисніть Tab.

Довший текст розширює аркуш донизу. Те, що стоїть під картками, зсувається й не перекривається.

### Токени

- Кольори: \`paper\`, \`surface\`, \`glass\`, \`glass-active\`, \`accent\`, \`accent-hover\`, \`text\`.
- Текст: \`text-script\` з \`font-script\` (тип), \`text-note\` з \`font-body\` (назва), \`text-button\` з \`font-ui\` (напис внизу, вигляд як у \`Button\` \`variant="text"\`).
- Кути: \`rounded-card\`, \`rounded-control\` (заливка напису).
- Тінь: \`shadow-raised\`.
- Нахил: \`rotate-card\`.
- Пропорції: \`aspect-cover\` (обкладинка, обрізається знизу), \`aspect-tape\` (скотч).
- Відступи: кроки 2, 4.
- Фон під картками: \`paper-grid\`.

### Коли використовувати

- У списку робіт, щоб перейти до кейсу. Кладіть на паперовий фон \`paper-grid\`.

### Коли не використовувати

- Для дії на сторінці чи у формі: беріть \`Button\`.
- Якщо переходити нікуди: картка завжди є посиланням.
- Якщо всередині потрібні власні кнопки чи посилання: у посилання їх вкладати не можна.

### Як брати в код

\`\`\`tsx
import cover from "@/assets/work-kindergarten.jpg";
import { WorkCard } from "@/components/WorkCard";

<WorkCard
  href="/cases/kindergarten"
  cover={cover}
  category="Redesign"
  title="Landing page for kindergarten"
/>
\`\`\`
`;

const meta = {
  title: "Components/WorkCard",
  component: WorkCard,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
    // Без цього в Controls потрапляють і всі службові пропси next/link.
    controls: { include: ["cover", "coverAlt", "category", "title", "linkLabel", "tilt", "href"] },
  },
  argTypes: {
    category: { control: "text" },
    title: { control: "text" },
    linkLabel: { control: "text" },
    tilt: { control: "select", options: ["left", "right"] },
    coverAlt: { control: "text" },
    href: { control: "text", description: "Адреса сторінки кейсу." },
    cover: { control: false },
  },
  args: {
    cover: kindergarten,
    coverAlt: "",
    category: "Redesign",
    title: "Landing page for kindergarten",
    linkLabel: "View project",
    tilt: "left",
    href: "#",
  },
  // Як у макеті: дві картки на папері в клітинку й кнопка під ними.
  // Controls змінюють першу картку: додайте довгу назву, і вона виросте донизу.
  render: (args) => (
    <div className="flex flex-col items-center gap-12 px-6 py-12 paper-grid">
      <div className="grid w-full items-start gap-12 md:grid-cols-2">
        <WorkCard {...args} />
        <WorkCard
          href="#"
          cover={edutime}
          category="Mobile app"
          title="UI/UX Design for Educational Platform"
          tilt="right"
        />
      </div>
      <Button>See more</Button>
    </div>
  ),
} satisfies Meta<typeof WorkCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
