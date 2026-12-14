import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { Button } from "./Button";

const description = `
Кнопка дизайн-системи портфоліо: запускає дію на сторінці чи у формі.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`primary\`, \`secondary\`, \`text\` | \`primary\` |
| \`size\` | \`md\` (звичайний), \`lg\` (великий) | \`lg\` для primary, \`md\` для решти |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`disabledReason\` | текст пояснення під вимкненою кнопкою | немає |
| \`type\` | \`button\`, \`submit\`, \`reset\` | \`button\` |

Решта атрибутів \`<button>\` (зокрема \`onClick\`, \`children\`) передаються як є.

### Варіанти

- **primary**: головна дія. Дві перехрещені стрічки \`accent\` з тінню, текст \`on-accent\`.
- **secondary**: другорядна дія. Скляна плашка \`glass\` з рамкою \`line-field\` і тінню, текст \`text\`.
- **text**: найтихіша дія. Без плашки, підкреслений текст \`accent\`, як «View project» на \`WorkCard\`.

### Стани

- **default**: вигляд варіанта.
- **hover**: у primary стрічки \`accent-hover\`, у secondary заливка \`glass-hover\`, у text з'являється заливка \`glass\`, а колір стає \`accent-hover\`.
- **active** (натискання): \`accent-active\` або \`glass-active\` (у text заливка \`glass-active\` і колір \`accent-active\`).
- **focus**: контур \`accent\` з відступом від краю, видно лише під час роботи з клавіатури. Натисніть Tab.
- **disabled**: текст \`text-muted\`; стрічки primary стають \`line\`, secondary стає \`surface\` з межею \`line\`; text лишається підкресленим. Кнопка має \`aria-disabled\`, а не атрибут \`disabled\`, тому лишається у фокусі. Натискання й відправлення форми заблоковані. Пояснення \`disabledReason\` показується під кнопкою і зв'язане з нею через \`aria-describedby\`.

### Токени

- Кольори: \`accent\`, \`accent-hover\`, \`accent-active\`, \`on-accent\`, \`glass\`, \`glass-hover\`, \`line-field\`, \`glass-active\`, \`surface\`, \`line\`, \`text\`, \`text-muted\`.
- Текст: \`text-cta\` (lg), \`text-button\` (md і пояснення), шрифт \`font-ui\`.
- Кути: \`rounded-control\`.
- Тінь: \`shadow-raised\`.
- Нахил стрічок: \`rotate-ribbon\`.
- Відступи: кроки 2, 3, 4, 6, 8, а на комп'ютері ще 12 з боків.

### Коли використовувати

- primary: одна головна дія в блоці.
- secondary: додаткові дії поруч із головною.
- text: легка дія всередині блока, яка не повинна сперечатися з головною.
- Вимкнений стан: коли дія тимчасово недоступна і є що пояснити. Завжди передавайте \`disabledReason\`.

### Коли не використовувати

- Для переходу на іншу сторінку: це посилання, а не кнопка.
- На темній нижній частині фону сторінки: рамка й текст secondary, текст text та контур фокуса там читаються погано.

### Як брати в код

\`\`\`tsx
import { Button } from "@/components/Button";

<Button onClick={openWork}>View my work</Button>

<Button variant="secondary" type="submit" disabled disabledReason="Заповніть усі поля">
  Надіслати
</Button>
\`\`\`
`;

const labels = { primary: "View my work", secondary: "Contact me", text: "View project" };

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    variant: { control: "select", options: ["primary", "secondary", "text"] },
    size: { control: "select", options: ["md", "lg"] },
    disabled: { control: "boolean" },
    disabledReason: { control: "text" },
    children: { control: "text", description: "Напис на кнопці." },
  },
  args: {
    variant: "primary",
    disabled: false,
    disabledReason: "Кнопка запрацює, коли заповните всі поля.",
  },
  // Напис як у макеті: свій для кожного варіанта, поки в Controls не введено інший.
  render: ({ children, ...args }) => (
    <div className="bg-surface p-8">
      <Button {...args}>{children || labels[args.variant ?? "primary"]}</Button>
    </div>
  ),
} satisfies Meta<typeof Button>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
