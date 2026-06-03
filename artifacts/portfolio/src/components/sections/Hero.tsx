import React, { Suspense } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WebGLErrorBoundary } from "@/components/WebGLErrorBoundary";

// Lazy load ParticleCanvas to optimize initial bundle size
const ParticleCanvas = React.lazy(() => import("./ParticleCanvas"));

export default function Hero() {
  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
      <div className="absolute inset-0 z-0 opacity-60">
        <WebGLErrorBoundary>
          <Suspense fallback={<div className="w-full h-full bg-transparent" />}>
            <ParticleCanvas />
          </Suspense>
        </WebGLErrorBoundary>
      </div>

      <div className="container relative z-10 mx-auto px-4 text-center md:text-left">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="text-xs uppercase tracking-[0.25em] text-secondary font-bold mb-6 bg-secondary/10 px-4 py-1.5 rounded-full inline-block backdrop-blur-sm border border-secondary/20 font-mono"
        >
          Hi, I'm
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter mb-4 text-gradient-premium"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          Saksham Sharma
        </motion.h1>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="text-2xl md:text-4xl font-bold text-muted-foreground mb-8"
        >
          <span className="text-gradient">AI Engineer</span> & Full Stack Builder
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.5 }}
          className="max-w-xl text-foreground/70 mb-10 text-lg mx-auto md:mx-0"
        >
          Building real-world, project-driven solutions with intelligent systems combining AI and cloud technologies.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="flex flex-col sm:flex-row items-center gap-4 justify-center md:justify-start"
        >
          <Button onClick={() => scrollTo('projects')} className="bg-primary hover:bg-primary/90 text-primary-foreground px-8 py-6 rounded-md text-lg w-full sm:w-auto transition-all shadow-[0_0_20px_rgba(139,92,246,0.3)] hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]">
            View Projects
          </Button>
          <Button onClick={() => scrollTo('contact')} variant="outline" className="border-secondary/50 text-secondary hover:bg-secondary/10 px-8 py-6 rounded-md text-lg w-full sm:w-auto transition-all glass">
            Contact Me
          </Button>
        </motion.div>
      </div>

      <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-50">
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/30 flex justify-center p-2">
          <div className="w-1 h-3 bg-primary rounded-full animate-[pulse_1.5s_infinite]" />
        </div>
      </div>
    </section>
  );
}
