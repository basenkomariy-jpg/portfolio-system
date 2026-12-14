"use client";

import { useId, type ButtonHTMLAttributes, type MouseEvent } from "react";
import { textLook } from "./buttonStyles";

const base = "group rounded-control border font-ui focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent";

const textSizes = { md: "text-button", lg: "text-cta" };

// primary: відступи навколо стрічок, щоб повернуті кінці лишались усередині кнопки.
// secondary: відступи самої плашки.
const paddings = {
  primary: { md: "px-8 py-6", lg: "px-8 py-6" },
  secondary: { md: "px-8 py-3 md:px-12", lg: "px-8 py-4 md:px-12" },
  text: { md: "px-2 py-2", lg: "px-2 py-3" },
};

const variants = {
  primary: "cursor-pointer border-transparent text-on-accent",
  secondary:
    "cursor-pointer border-line-field bg-glass text-text shadow-raised hover:bg-glass-hover active:bg-glass-active",
  text: `cursor-pointer border-transparent ${textLook} hover:bg-glass hover:text-accent-hover active:bg-glass-active active:text-accent-active`,
};

const disabledVariants = {
  primary: "cursor-not-allowed border-transparent text-text-muted",
  secondary: "cursor-not-allowed border-line bg-surface text-text-muted",
  text: "cursor-not-allowed border-transparent text-text-muted underline",
};

const ribbon = "absolute inset-y-0 -inset-x-4 shadow-raised";
const ribbonColor = "bg-accent group-hover:bg-accent-hover group-active:bg-accent-active";

type ButtonProps = Omit<ButtonHTMLAttributes<HTMLButtonElement>, "disabled"> & {
  /** Вигляд: основна дія (`primary`), другорядна (`secondary`) чи текстова (`text`). */
  variant?: keyof typeof variants;
  /** Розмір: звичайний (`md`) чи великий (`lg`). За замовчуванням `lg` для primary, `md` для решти. */
  size?: keyof typeof textSizes;
  /** Вимикає кнопку через `aria-disabled`: вона лишається у фокусі, але не спрацьовує. */
  disabled?: boolean;
  /** Пояснення під вимкненою кнопкою: чому вона недоступна. */
  disabledReason?: string;
};

/** Кнопка дизайн-системи портфоліо. */
export function Button({
  variant = "primary",
  size,
  disabled = false,
  disabledReason,
  type = "button",
  className,
  onClick,
  children,
  "aria-describedby": describedBy,
  ...props
}: ButtonProps) {
  const reasonId = useId();
  const showReason = disabled && Boolean(disabledReason);
  const textSize = size ?? (variant === "primary" ? "lg" : "md");
  const ribbonClasses = `${ribbon} ${disabled ? "bg-line" : ribbonColor}`;

  function handleClick(event: MouseEvent<HTMLButtonElement>) {
    // aria-disabled сам нічого не блокує: зупиняємо дію й відправлення форми.
    if (disabled) {
      event.preventDefault();
      return;
    }
    onClick?.(event);
  }

  return (
    <span className="inline-flex flex-col items-center gap-2">
      <button
        {...props}
        type={type}
        aria-disabled={disabled || undefined}
        aria-describedby={[describedBy, showReason && reasonId].filter(Boolean).join(" ") || undefined}
        className={[
          base,
          textSizes[textSize],
          paddings[variant][textSize],
          disabled ? disabledVariants[variant] : variants[variant],
          className,
        ]
          .filter(Boolean)
          .join(" ")}
        onClick={handleClick}
      >
        {variant === "primary" ? (
          <span className="relative block px-8 py-3 md:px-12">
            <span aria-hidden="true" className={`${ribbonClasses} -translate-x-3 -rotate-ribbon`} />
            <span aria-hidden="true" className={`${ribbonClasses} translate-x-3 rotate-ribbon`} />
            <span className="relative px-3">{children}</span>
          </span>
        ) : (
          children
        )}
      </button>
      {showReason && (
        <span id={reasonId} className="font-ui text-button text-text">
          {disabledReason}
        </span>
      )}
    </span>
  );
}
