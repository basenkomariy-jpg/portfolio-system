import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import { type ComponentProps } from "react";
import { textLook } from "./buttonStyles";

// Відступ p-4 дає білі поля навколо обкладинки. Контур фокуса стоїть усередині
// цих полів, тому його контраст не залежить від фону сторінки під карткою.
const base =
  "group relative flex w-full flex-col gap-4 rounded-card bg-paper p-4 text-text hover:shadow-raised active:bg-surface active:shadow-none focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-accent";

const tilts = { left: "-rotate-card", right: "rotate-card" };

type WorkCardProps = Omit<ComponentProps<typeof Link>, "title" | "children"> & {
  /** Обкладинка: імпортована картинка з `src/assets`. */
  cover: StaticImageData;
  /** Опис картинки. Порожній, якщо обкладинка нічого не додає до тексту картки. */
  coverAlt?: string;
  /** Тип роботи рукописним шрифтом. Лише латиниця. */
  category: string;
  /** Назва роботи. */
  title: string;
  /** Напис внизу картки. */
  linkLabel?: string;
  /** Куди нахилена картка. */
  tilt?: keyof typeof tilts;
};

/** Картка роботи: білий аркуш на скотчі. Уся картка є посиланням на кейс. */
export function WorkCard({
  cover,
  coverAlt = "",
  category,
  title,
  linkLabel = "View project",
  tilt = "left",
  className,
  ...props
}: WorkCardProps) {
  return (
    <Link {...props} className={[base, tilts[tilt], className].filter(Boolean).join(" ")}>
      <span aria-hidden="true" className="absolute left-1/2 top-0 aspect-tape w-1/6 -translate-x-1/2 -translate-y-1/2 bg-glass" />
      <Image
        src={cover}
        alt={coverAlt}
        sizes="(min-width: 48rem) 50vw, 100vw"
        className="aspect-cover w-full object-cover object-top"
      />
      <div className="flex flex-col gap-2 px-2">
        <p className="font-script text-script">{category}</p>
        <h3 className="font-body text-note wrap-anywhere">{title}</h3>
        <span className={`self-end rounded-control px-2 py-2 font-ui text-button ${textLook} group-hover:bg-glass group-hover:text-accent-hover group-active:bg-glass-active group-active:text-accent-active`}>
          {linkLabel}
        </span>
      </div>
    </Link>
  );
}
