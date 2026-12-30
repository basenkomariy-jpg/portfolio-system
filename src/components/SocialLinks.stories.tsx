import type { Meta, StoryObj } from "@storybook/nextjs-vite";
import { SocialLinks } from "./SocialLinks";

const description = `
Ряд із чотирьох іконок: Instagram, Telegram, LinkedIn, Behance.

### Параметри

| Параметр | Значення | За замовчуванням |
| --- | --- | --- |
| \`variant\` | \`plain\` (бічне меню), \`circle\` (футер) | \`plain\` |
| \`links\` | адреси за назвою мережі | немає |

### Стани

Стани має лише іконка з адресою: **default**, **hover**, **active**, **focus-visible** (Tab).
Без адреси це просто іконка: її не натиснути й не виділити. Disabled немає.

### Токени

\`accent\`, \`accent-active\`, \`glass\`, \`glass-active\`, \`text\`, \`on-accent\`, \`rounded-control\`, \`rounded-round\`.

### Як брати в код

\`\`\`tsx
import { SocialLinks } from "@/components/SocialLinks";

<SocialLinks variant="circle" links={{ Instagram: instagramUrl }} />
\`\`\`
`;

const meta = {
  title: "Components/SocialLinks",
  component: SocialLinks,
  tags: ["autodocs"],
  parameters: { docs: { description: { component: description } } },
  argTypes: {
    variant: { control: "inline-radio", options: ["plain", "circle"] },
    links: {
      name: "links",
      control: "boolean",
      mapping: {
        true: { Instagram: "#instagram", Telegram: "#telegram", LinkedIn: "#linkedin", Behance: "#behance" },
        false: {},
      },
    },
  },
} satisfies Meta<typeof SocialLinks>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Playground: Story = { args: { variant: "plain" } };
