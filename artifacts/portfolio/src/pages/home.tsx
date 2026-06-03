import { useEffect } from "react";
import Lenis from "lenis";
import Cursor from "@/components/layout/Cursor";
import Navigation from "@/components/layout/Navigation";
import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import Projects from "@/components/sections/Projects";
import Achievements from "@/components/sections/Achievements";
import Skills from "@/components/sections/Skills";
import Education from "@/components/sections/Education";
import Contact from "@/components/sections/Contact";
import { useActiveSectionMetadata } from "@/hooks/useActiveSectionMetadata";

export default function Home() {
  useActiveSectionMetadata();

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: "vertical",
      gestureOrientation: "vertical",
      smoothWheel: true,
      wheelMultiplier: 1,
      touchMultiplier: 2,
    });

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
    };
  }, []);

  return (
    <main className="relative min-h-screen bg-background w-full text-foreground">
      <Cursor />
      <Navigation />
      
      <div className="relative z-10 flex flex-col">
        <Hero />
        <About />
        <Projects />
        <Achievements />
        <Skills />
        <Education />
        <Contact />
      </div>
    </main>
  );
}
