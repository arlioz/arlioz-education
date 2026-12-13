import { Header } from "@/components/Header";
import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Faq } from "@/components/sections/Faq";
import { Footer } from "@/components/sections/Footer";
import { Formats } from "@/components/sections/Formats";
import { Hero } from "@/components/sections/Hero";
import { Journey } from "@/components/sections/Journey";
import { Stats } from "@/components/sections/Stats";
import { Teacher } from "@/components/sections/Teacher";

export default function Home() {
  return (
    <>
      <Header />
      <main id="contenu" tabIndex={-1} className="outline-none">
        <Hero />
        <Stats />
        <Audience />
        <Journey />
        <Formats />
        <Teacher />
        <Faq />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
