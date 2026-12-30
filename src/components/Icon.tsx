import type { StaticImageData } from "next/image";

type IconProps = {
  /** SVG з src/assets/icons. Колір іконки береться з кольору тексту. */
  src: StaticImageData;
  className?: string;
};

/** Декоративна іконка: SVG-файл як маска, залита поточним кольором тексту. */
export function Icon({ src, className }: IconProps) {
  return (
    <span
      aria-hidden
      className={["block bg-current mask-center mask-no-repeat", className].filter(Boolean).join(" ")}
      style={{ maskImage: `url("${src.src}")` }}
    />
  );
}
