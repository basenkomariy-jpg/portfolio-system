"use client";

import { type ComponentProps } from "react";
import { Button } from "@/components/Button";

type SectionButtonProps = Omit<ComponentProps<typeof Button>, "onClick"> & {
  /** id секції на цій сторінці, до якої прокручує кнопка. */
  target: string;
};

/** Кнопка з дизайн-системи, що веде до секції на тій самій сторінці. */
export function SectionButton({ target, ...props }: SectionButtonProps) {
  return <Button {...props} onClick={() => { window.location.hash = target; }} />;
}
