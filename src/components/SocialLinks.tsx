import type { ComponentProps } from "react";
import behance from "@/assets/icons/behance.svg";
import instagram from "@/assets/icons/instagram.svg";
import linkedin from "@/assets/icons/linkedin.svg";
import telegram from "@/assets/icons/telegram.svg";
import { Icon } from "./Icon";

export type SocialNetwork = "Instagram" | "Telegram" | "LinkedIn" | "Behance";

const icons = { Instagram: instagram, Telegram: telegram, LinkedIn: linkedin, Behance: behance };
const networks = Object.keys(icons) as SocialNetwork[];

const looks = {
  plain: {
    base: "rounded-control text-accent",
    interactive: "hover:bg-glass active:bg-glass-active",
    icon: "size-8",
  },
  circle: {
    base: "rounded-round bg-text text-on-accent",
    interactive: "hover:bg-accent active:bg-accent-active",
    // Іконка вдвічі менша за кружок.
    icon: "size-4 mask-contain",
  },
};

type SocialLinksProps = Omit<ComponentProps<"ul">, "children"> & {
  /** `plain`: акцентні іконки без фону. `circle`: білі іконки в темних кружках. */
  variant?: keyof typeof looks;
  /** Адреси соцмереж. Мережа без адреси показується як іконка без посилання. */
  links?: Partial<Record<SocialNetwork, string>>;
};

/** Ряд іконок соцмереж. */
export function SocialLinks({ variant = "plain", links = {}, className, ...props }: SocialLinksProps) {
  const look = looks[variant];

  return (
    <ul {...props} className={["flex justify-center gap-2", className].filter(Boolean).join(" ")}>
      {networks.map((name) => {
        const href = links[name];
        const box = `flex size-8 items-center justify-center ${look.base}`;
        const icon = <Icon src={icons[name]} className={look.icon} />;
        return (
          <li key={name}>
            {href ? (
              <a
                href={href}
                aria-label={name}
                className={`${box} ${look.interactive} focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent`}
              >
                {icon}
              </a>
            ) : (
              <span role="img" aria-label={name} className={box}>
                {icon}
              </span>
            )}
          </li>
        );
      })}
    </ul>
  );
}
