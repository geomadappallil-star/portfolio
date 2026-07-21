import { ScrollProgress } from "@/components/ScrollProgress";
import { BackgroundBlobs } from "@/components/BackgroundBlobs";
import { Nav } from "@/components/Nav";
import { Hero } from "@/components/Hero";
import { Skills } from "@/components/Skills";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Art } from "@/components/Art";
import { Contact } from "@/components/Contact";
import { Footer } from "@/components/Footer";

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <BackgroundBlobs />
      <Nav />
      <main className="flex-1">
        <Hero />
        <Skills />
        <Experience />
        <Projects />
        <Art />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
