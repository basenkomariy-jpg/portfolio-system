"use client";

import Link from "next/link";
import { useEffect, useId, useRef, useState, type ComponentProps } from "react";
import { Button } from "./Button";

// Контур фокуса стоїть на власному фоні меню (surface), тому його контраст
// не залежить від того, що лежить на сторінці під меню.
const itemBase =
  "block rounded-control px-4 py-4 font-ui text-button hover:bg-glass hover:text-accent-hover active:bg-glass-active active:text-accent-active focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent md:py-3";

// На вузькому екрані список лежить поверх контенту (absolute), на широкому стоїть у рядок.
const listBase =
  "absolute inset-x-0 top-full z-10 flex-col gap-2 border-b border-line bg-surface p-4 shadow-raised md:static md:flex md:flex-row md:justify-end md:border-b-0 md:p-0 md:shadow-none";

export type NavigationItem = { label: string; href: string };

const defaultItems: NavigationItem[] = [
  { label: "About", href: "/#about" },
  { label: "Skills", href: "/#skills" },
  { label: "Works", href: "/#works" },
  { label: "Contact", href: "/#contact" },
];

type NavigationProps = Omit<ComponentProps<"nav">, "children"> & {
  /** Пункти меню: напис і адреса. За замовчуванням розділи головної сторінки. */
  items?: NavigationItem[];
  /** Адреса активного пункту. Має збігатися з `href` одного з пунктів. */
  activeHref?: string;
  /** Напис на кнопці, у яку меню згортається на вузькому екрані. */
  menuLabel?: string;
};

/** Головне меню сайту. */
export function Navigation({
  items = defaultItems,
  activeHref,
  menuLabel = "Menu",
  className,
  "aria-label": ariaLabel = "Main",
  ...props
}: NavigationProps) {
  const [open, setOpen] = useState(false);
  const listId = useId();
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

  return (
    <nav
      {...props}
      ref={navRef}
      aria-label={ariaLabel}
      className={["relative border-b border-line bg-surface p-3 md:px-8", className].filter(Boolean).join(" ")}
    >
      <div className="flex justify-end md:hidden">
        <Button
          variant="secondary"
          aria-expanded={open}
          aria-controls={listId}
          onClick={() => setOpen((value) => !value)}
        >
          {menuLabel}
        </Button>
      </div>
      <ul id={listId} className={`${listBase} ${open ? "flex" : "hidden"}`}>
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
    </nav>
  );
}
