import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { Footer } from "@/components/sections/Footer";
import { Hero } from "@/components/sections/Hero";
import { Nav } from "@/components/sections/Nav";
import { Services } from "@/components/sections/Services";
import { Works } from "@/components/sections/Works";

// Порядок і якорі секцій: docs/homepage.md.
export default function Home() {
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Works />
        <Services />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
