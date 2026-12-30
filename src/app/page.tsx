import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { Audience } from "@/components/sections/Audience";
import { Contact } from "@/components/sections/Contact";
import { Examples } from "@/components/sections/Examples";
import { Hero } from "@/components/sections/Hero";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";

export default function Home() {
  return (
    <>
      <Header />
      <main id="conteudo">
        <Hero />
        <Audience />
        <Services />
        <Process />
        <Examples />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
