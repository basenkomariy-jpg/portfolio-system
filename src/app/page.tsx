import { Hero } from "./Hero";

export default function Home() {
  return (
    <main>
      <Hero />
      {/* Цілі кнопок першого екрана. Вміст зʼявиться з наступними екранами. */}
      <section id="about" />
      <section id="works" />
      <section id="contact" />
    </main>
  );
}
