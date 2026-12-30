import Image from "next/image";
import noteDesktop from "@/assets/hero-note-desktop.webp";
import noteMobile from "@/assets/hero-note-mobile.webp";
import notebookDesktop from "@/assets/hero-notebook-desktop.webp";
import notebookMobile from "@/assets/hero-notebook-mobile.webp";
import photo from "@/assets/hero-photo.webp";
import sticker from "@/assets/hero-sticker.svg";
import titleDesktop from "@/assets/hero-title-desktop.webp";
import titleMobile from "@/assets/hero-title-mobile.webp";
import { SectionButton } from "@/app/SectionButton";

// На телефоні папір гладкий і крізь кнопку нічого не просвічує, тому скло
// показуємо білим краєм і відблиском. На десктопі скляний вигляд дає клітинка під кнопкою.
const mobileGlass =
  "whitespace-nowrap max-md:backdrop-blur-sm max-md:border-line-decor max-md:bg-linear-to-br max-md:from-line-decor/60 max-md:via-transparent max-md:to-line-decor/30";

// Перший екран: розгорнутий блокнот.
// До md це мобільний макет в одну колонку.
// Від md це десктопний макет 1440×1024: елементи стоять за його координатами
// (left-57 = 228px), а вся композиція разом зменшується через zoom, щоб влізти у вікно.
// Картинки-папір декоративні, тому alt порожній.
export function Hero() {
  return (
    <section id="cover" className="relative isolate flex min-h-dvh justify-center overflow-hidden bg-canvas-mobile px-4 py-12 md:h-dvh md:min-h-0 md:items-center md:bg-canvas-desktop md:p-0">
      <div className="relative mt-12 flex w-full self-start md:self-center flex-col items-center gap-6 pt-8 md:m-0 md:block md:h-256 md:w-360 md:shrink-0 md:p-0 md:[--fit:min(1,tan(atan2(100vw,1320px)),tan(atan2(100dvh,900px)))] md:[zoom:var(--fit)]">
        {/*
          Мобільний блокнот тягнеться за вмістом: його нижній край на 24px нижче листка.
          Праворуч у картинці темна смуга (близько 8% ширини), вона виходить за рамку й обрізається.
        */}
        <div className="absolute -inset-x-4 -bottom-6 -top-12 -z-10 overflow-hidden md:hidden">
          <Image
            src={notebookMobile}
            alt=""
            fetchPriority="high"
            sizes="110vw"
            className="h-full w-[110%] max-w-none"
          />
        </div>

        <Image
          src={notebookDesktop}
          alt=""
          fetchPriority="high"
          sizes="1920px"
          className="hidden max-w-none object-cover md:absolute md:-left-60 md:-top-26.75 md:block md:h-320.25 md:w-480.25"
        />

        <div className="relative flex aspect-torn-title w-[calc(100%-3.25rem)] items-center justify-center md:absolute md:left-56.75 md:top-39.5 md:w-134.5">
          <Image src={titleMobile} alt="" sizes="400px" className="absolute inset-0 size-full object-cover md:hidden" />
          <Image src={titleDesktop} alt="" sizes="538px" className="absolute inset-0 hidden size-full object-cover md:block" />
          <p className="relative font-display text-display">Portfolio</p>
        </div>

        {/* На мобільному це сітка з двох колонок, на десктопі кожен елемент стоїть окремо. */}
        <div className="grid grid-cols-[auto_auto] items-center gap-x-6 gap-y-4 md:contents">
          <figure className="row-span-2 flex aspect-polaroid w-36 flex-col items-center justify-between bg-line-decor p-2 shadow-raised md:absolute md:left-77.25 md:top-97.5 md:w-56 md:-rotate-ribbon md:p-3">
            <Image src={photo} alt="Mariia Basenko" sizes="(min-width: 48rem) 224px, 144px" className="aspect-polaroid-photo w-full object-cover object-top" />
            <figcaption className="font-script text-signature">Mariia Basenko</figcaption>
          </figure>

          <p className="self-end text-center font-script text-script underline decoration-1 underline-offset-4 md:absolute md:left-107.25 md:top-189 md:-translate-x-1/2 md:-translate-y-1/2 md:whitespace-nowrap">
            UI/UX Designer
          </p>

          <div className="flex flex-col items-center gap-4 self-start md:contents">
            <div className="md:absolute md:left-161 md:top-114 md:-translate-x-1/2 md:-translate-y-1/2">
              <SectionButton className={mobileGlass} variant="secondary" target="about">
                About me
              </SectionButton>
            </div>
            <div className="md:absolute md:left-161 md:top-135 md:-translate-x-1/2 md:-translate-y-1/2">
              <SectionButton className={mobileGlass} variant="secondary" target="contact">
                My CV
              </SectionButton>
            </div>
          </div>
        </div>

        <Image src={sticker} alt="" className="hidden aspect-sticker w-40 md:absolute md:left-143.75 md:top-173 md:block md:rotate-ribbon" />

        {/* На мобільному кнопка стоїть над нотаткою, тому order. */}
        <div className="flex flex-col items-center gap-3 md:contents">
          <div className="relative order-2 -mt-2.5 aspect-note w-52 md:mt-0 md:absolute md:left-198 md:top-33.25 md:w-117 md:rotate-card">
            <Image src={noteMobile} alt="" sizes="208px" className="absolute inset-0 size-full drop-shadow-[4px_4px_4px_var(--color-shadow)] md:hidden" />
            <Image src={noteDesktop} alt="" sizes="468px" className="absolute inset-0 hidden size-full drop-shadow-[4px_4px_4px_var(--color-shadow)] md:block" />
            <h1 className="absolute inset-x-6 bottom-2 top-1/4 flex items-center justify-center text-balance text-center font-body text-note md:inset-x-12 md:bottom-12 md:top-1/3">
              Designing websites and interfaces for education projects, so learning feels clear and easy from the very
              first click
            </h1>
          </div>

          <div className="order-1 md:absolute md:left-253.75 md:top-160.75 md:-translate-x-1/2 md:-translate-y-1/2 md:whitespace-nowrap">
            <SectionButton target="works">View my work</SectionButton>
          </div>

          {/* На телефоні цієї кнопки немає. */}
          <div className="hidden md:absolute md:left-249.75 md:top-190.75 md:block md:-translate-x-1/2 md:-translate-y-1/2">
            <SectionButton className="whitespace-nowrap" variant="secondary" target="contact">
              Contact me
            </SectionButton>
          </div>
        </div>
      </div>
    </section>
  );
}
