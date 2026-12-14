import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { FormField } from "./FormField";

const description = `
Текстове поле з підписом: для введення одного рядка у формі.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`label\` | текст підпису (обов'язковий) | немає |
| \`defaultValue\` | початкове значення поля | порожньо |
| \`error\` | \`true\`, \`false\` | \`false\` |
| \`errorText\` | текст помилки під полем | «Перевірте це поле.» |
| \`disabled\` | \`true\`, \`false\` | \`false\` |
| \`type\` | \`text\`, \`email\`, \`tel\`, \`url\` тощо | \`text\` |

Решта атрибутів \`<input>\` (зокрема \`name\`, \`value\`, \`onChange\`, \`placeholder\`, \`required\`) передаються як є.

### Варіанти

Варіант один. Підпис завжди над полем, поле займає всю ширину контейнера.

### Стани

- **default**: фон \`surface\`, межа \`line-field\`.
- **hover**: межа \`line-field-hover\`.
- **focus**: контур \`accent\` з відступом від краю. Клацніть у поле або натисніть Tab.
- **заповнене**: введений текст кольором \`text\` (плейсхолдер, для порівняння, \`text-muted\`). У Controls заповніть \`defaultValue\`.
- **помилка**: межа \`danger\`, під полем іконка й текст кольором \`danger\`. Поле має \`aria-invalid\`, текст помилки зв'язаний з ним через \`aria-describedby\`.
- **disabled**: межа \`line\`, підпис і значення \`text-muted\`. Поле не приймає введення й не отримує фокус. Помилка на вимкненому полі не показується.

### Токени

- Кольори: \`surface\`, \`line-field\`, \`line-field-hover\`, \`line\`, \`accent\`, \`text\`, \`text-muted\`, \`danger\`.
- Текст: \`text-button\`, шрифт \`font-ui\`.
- Кути: \`rounded-control\`.
- Відступи: кроки 2, 3, 4.

### Коли використовувати

- Коротка відповідь в один рядок: ім'я, пошта, тема повідомлення.
- Помилка: коли значення треба виправити. Текст пояснює, що саме зробити.

### Коли не використовувати

- Для довгого тексту в кілька рядків: потрібне багаторядкове поле.
- Для вибору з готових варіантів: потрібен список, прапорець чи перемикач.
- Без підпису: плейсхолдер не замінює \`label\`.
- На темній нижній частині фону сторінки: підпис, помилка й контур фокуса там читаються погано.

### Як брати в код

\`\`\`tsx
import { FormField } from "@/components/FormField";

<FormField label="Ваше ім'я" name="name" />

<FormField label="Пошта" type="email" name="email" error errorText="Введіть адресу зі знаком @." />
\`\`\`
`;

const meta = {
  title: "Components/FormField",
  component: FormField,
  tags: ["autodocs"],
  parameters: {
    docs: { description: { component: description } },
  },
  argTypes: {
    label: { control: "text" },
    defaultValue: { control: "text", description: "Значення поля. Порожнє поле чи заповнене." },
    placeholder: { control: "text", description: "Підказка в порожньому полі." },
    error: { control: "boolean" },
    errorText: { control: "text" },
    disabled: { control: "boolean" },
  },
  args: {
    label: "Пошта",
    defaultValue: "",
    placeholder: "name@example.com",
    error: false,
    errorText: "Введіть адресу зі знаком @.",
    disabled: false,
  },
  // key: без нього зміна defaultValue у Controls не оновить уже намальоване поле.
  render: (args) => (
    <div className="bg-surface p-8">
      <FormField key={String(args.defaultValue)} {...args} />
    </div>
  ),
} satisfies Meta<typeof FormField>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = {};
