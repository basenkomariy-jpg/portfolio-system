import { Birthstone, Inter, Italiana, Roboto } from "next/font/google";

// Italiana і Birthstone у Google Fonts не мають кирилиці (лише latin),
// тому для них subsets: ["latin"]. Inter і Roboto мають обидва набори.
// Змінні --font-* підключаються до токенів --font-* у globals.css.

export const italiana = Italiana({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-italiana",
});

export const birthstone = Birthstone({
  weight: "400",
  subsets: ["latin"],
  variable: "--font-birthstone",
});

export const inter = Inter({
  weight: "300",
  subsets: ["latin", "cyrillic"],
  variable: "--font-inter",
});

export const roboto = Roboto({
  weight: "200",
  subsets: ["latin", "cyrillic"],
  variable: "--font-roboto",
});
