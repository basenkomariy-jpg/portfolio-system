import type { Metadata } from "next";
import "./globals.css";
import { birthstone, inter, italiana, roboto } from "./fonts";

export const metadata: Metadata = {
  title: "Portfolio",
  description: "Портфоліо UI/UX-дизайнерки для освітніх проєктів",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="uk"
      className={`${italiana.variable} ${birthstone.variable} ${inter.variable} ${roboto.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
