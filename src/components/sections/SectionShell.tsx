import type { ReactNode } from "react";

type SectionShellProps = {
  /** Якір секції з docs/homepage.md. */
  id: string;
  title: string;
  children?: ReactNode;
};

/**
 * Спільна розкладка секцій: бічні поля, ширина контенту й відстань від попередньої секції.
 * Відступ стоїть усередині секції, тому після переходу за якорем заголовок не ховається під меню.
 */
export function SectionShell({ id, title, children }: SectionShellProps) {
  return (
    <section id={id} aria-labelledby={`${id}-title`} className="px-4 pt-section md:px-8">
      <div className="mx-auto flex w-full max-w-page flex-col gap-8">
        <h2 id={`${id}-title`} className="text-center font-ui text-cta">
          {title}
        </h2>
        {children}
      </div>
    </section>
  );
}
