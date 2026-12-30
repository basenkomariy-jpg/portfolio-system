import { Navigation } from "@/components/Navigation";

// Меню лежить поверх першого екрана й не зсуває його.
// До md прокручується разом зі сторінкою, від md лишається вгорі (h-0, щоб не займати місця).
// Від md смуга зменшується разом із першим екраном, тож тексти в них однакового розміру.
export function Nav() {
  return (
    <header id="nav" className="absolute inset-x-0 top-0 z-20 md:sticky md:h-0">
      <Navigation className="md:first-screen-fit" />
    </header>
  );
}
