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
    <main className="relative min-h-screen bg-background w-full text-foreground overflow-hidden">
      {/* Premium Light Theme Background Mesh */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        {/* Soft floating radial gradient blobs */}
        <div className="absolute top-[5%] left-[-15%] w-[60vw] h-[60vw] max-w-[650px] rounded-full bg-gradient-to-br from-indigo-200/30 to-purple-200/30 blur-[120px] animate-pulse duration-[10s]" />
        <div className="absolute top-[35%] right-[-15%] w-[55vw] h-[55vw] max-w-[550px] rounded-full bg-gradient-to-br from-pink-200/20 to-violet-200/25 blur-[100px] animate-pulse duration-[12s]" />
        <div className="absolute bottom-[25%] left-[5%] w-[45vw] h-[45vw] max-w-[500px] rounded-full bg-gradient-to-br from-cyan-100/30 to-blue-200/20 blur-[110px] animate-pulse duration-[8s]" />
        <div className="absolute bottom-[2%] right-[5%] w-[55vw] h-[55vw] max-w-[650px] rounded-full bg-gradient-to-br from-purple-100/30 to-pink-100/20 blur-[130px] animate-pulse duration-[14s]" />
        
        {/* Elegant grid overlay */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#00000005_1px,transparent_1px),linear-gradient(to_bottom,#00000005_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_80%,transparent_100%)]" />
      </div>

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
