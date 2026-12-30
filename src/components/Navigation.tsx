"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import languageIcon from "@/assets/icons/language.svg";
import menuIcon from "@/assets/icons/menu.svg";
import { Icon } from "./Icon";
import { SocialLinks } from "./SocialLinks";

// Контур фокуса стоїть на власному фоні меню (surface), тому його контраст
// не залежить від того, що лежить на сторінці під меню.
const itemBase =
  "block rounded-control px-4 py-4 text-center font-body text-button hover:bg-glass hover:text-accent-hover active:bg-glass-active active:text-accent-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:py-3 md:font-ui";

// На вузькому екрані це бічна панель поверх сторінки, на широкому пункти в рядок.
const panelBase =
  "fixed right-0 top-0 z-10 h-dvh w-52 flex-col items-center gap-3 overflow-y-auto bg-surface p-3 shadow-raised md:static md:flex md:h-auto md:w-auto md:flex-row md:items-center md:justify-end md:overflow-visible md:bg-transparent md:p-0 md:shadow-none";

export type NavigationItem = { label: string; href: string };

const defaultItems: NavigationItem[] = [
  { label: "Projects", href: "/#works" },
  { label: "My services", href: "/#services" },
  { label: "About me", href: "/#about" },
  { label: "Contacts", href: "/#contact" },
];

type NavigationProps = Omit<ComponentProps<"nav">, "children"> & {
  /** Пункти меню: напис і адреса. За замовчуванням розділи головної сторінки. */
  items?: NavigationItem[];
  /** Адреса активного пункту. Має збігатися з `href` одного з пунктів. */
  activeHref?: string;
  /** Назва кнопки з трьох рисок для скрінрідера (вузький екран). */
  menuLabel?: string;
  /** Імʼя: зліва в смузі на широкому екрані, вгорі бічної панелі на вузькому. */
  brand?: string;
};

/** Головне меню сайту. */
export function Navigation({
  items = defaultItems,
  activeHref,
  menuLabel = "Menu",
  brand = "Mariia Basenko",
  className,
  "aria-label": ariaLabel = "Main",
  ...props
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
  // Другої мови ще немає: глобус вимкнений і на натискання пояснює чому.
  const [languageNote, setLanguageNote] = useState(false);
  const languageNoteId = useId();
  const navRef = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!open) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      // Якщо фокус був у меню, повертаємо його на кнопку, щоб не загубився.
      if (navRef.current?.contains(document.activeElement)) {
        navRef.current.querySelector("button")?.focus();
      }
      setOpen(false);
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  // Той самий глобус стоїть у бічній панелі та в кінці рядка на широкому екрані.
  const languageButton = (describedBy: string) => (
    <button
      type="button"
      aria-label="Change language"
      aria-disabled
      aria-describedby={describedBy}
      onClick={() => setLanguageNote((value) => !value)}
      className="flex size-12 shrink-0 cursor-not-allowed items-center justify-center rounded-control text-text-muted focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
    >
      <Icon src={languageIcon} className="size-8" />
    </button>
  );

  return (
    <nav
      {...props}
      ref={navRef}
      aria-label={ariaLabel}
      className={["flex justify-end p-3 md:items-center md:justify-between md:border-b md:border-line md:bg-surface md:px-8", className]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Імʼя повертає на перший екран. */}
      <Link
        href="/#cover"
        className="hidden rounded-control px-2 py-2 font-script text-signature text-text hover:bg-glass hover:text-accent-hover active:bg-glass-active active:text-accent-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:block"
      >
        {brand}
      </Link>
      <button
        type="button"
        aria-label={menuLabel}
        aria-expanded={open}
        aria-controls={listId}
        onClick={() => setOpen((value) => !value)}
        className="flex size-12 cursor-pointer items-center justify-center rounded-control text-text hover:bg-glass active:bg-glass-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:hidden"
      >
        <Icon src={menuIcon} className="size-8 mask-contain" />
      </button>
      {/* Натискання повз панель закриває меню. */}
      {open && <div aria-hidden className="fixed inset-0 md:hidden" onClick={() => setOpen(false)} />}
      <div id={listId} className={`${panelBase} ${open ? "flex" : "hidden"}`}>
        <div className="flex w-full items-center md:hidden">
          <p className="flex-1 text-center font-script text-signature">{brand}</p>
          {languageButton(languageNoteId)}
        </div>
        <p
          id={languageNoteId}
          role="status"
          className={languageNote ? "text-center font-body text-button text-text-muted md:hidden" : "sr-only"}
        >
          Czech version is coming soon
        </p>
        <ul className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
          {items.map((item) => {
            const active = item.href === activeHref;
            return (
              <li key={item.href}>
                <Link
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={`${itemBase} ${active ? "text-accent underline decoration-2" : "text-text"}`}
                  onClick={() => setOpen(false)}
                >
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
        <SocialLinks className="md:hidden" />
        <div className="relative hidden md:block">
          {languageButton(`${languageNoteId}-wide`)}
          <p
            id={`${languageNoteId}-wide`}
            role="status"
            className={
              languageNote
                ? "absolute right-0 top-full z-10 whitespace-nowrap rounded-control bg-surface p-3 font-body text-button text-text-muted shadow-raised"
                : "sr-only"
            }
          >
            Czech version is coming soon
          </p>
        </div>
      </div>
    </nav>
  );
}
