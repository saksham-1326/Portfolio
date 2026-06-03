import React, { Suspense, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WebGLErrorBoundary } from "@/components/WebGLErrorBoundary";
import { Download, ArrowRight, Sparkles, CheckCircle2 } from "lucide-react";

// Lazy load ParticleCanvas to optimize initial bundle size
const ParticleCanvas = React.lazy(() => import("./ParticleCanvas"));

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["AI Engineer", "Full Stack Builder", "Problem Solver", "System Architect"];

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  const scrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen w-full flex items-center justify-center overflow-hidden pt-24 pb-16">
      {/* Background canvas container - soft opacity for light mode */}
      <div className="absolute inset-0 z-0 opacity-30">
        <WebGLErrorBoundary>
          <Suspense fallback={<div className="w-full h-full bg-transparent" />}>
            <ParticleCanvas />
          </Suspense>
        </WebGLErrorBoundary>
      </div>

      <div className="container relative z-10 mx-auto px-6 md:px-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Text Content Column */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Availability Badge */}
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-50 border border-emerald-200 text-emerald-700 text-xs font-semibold tracking-wide uppercase shadow-sm"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
              </span>
              Available for opportunities
            </motion.div>

            {/* Headline */}
            <div className="space-y-3">
              <motion.span
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.1 }}
                className="block text-sm font-semibold tracking-[0.2em] text-indigo-600 uppercase font-mono"
              >
                Hi, my name is
              </motion.span>
              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tight text-gradient-premium leading-[1.05]"
              >
                Saksham Sharma
              </motion.h1>
            </div>

            {/* Animated Role Text */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="text-2xl md:text-4xl font-bold text-slate-600 flex items-center justify-center lg:justify-start gap-2 h-12"
            >
              <span>I build as an</span>
              <div className="relative overflow-hidden inline-block h-full min-w-[250px] text-left">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute text-indigo-600 font-extrabold"
                  >
                    {roles[roleIndex]}
                  </motion.span>
                </AnimatePresence>
              </div>
            </motion.div>

            {/* Introduction Paragraph */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="max-w-xl text-slate-600/90 text-lg md:text-xl leading-relaxed mx-auto lg:mx-0"
            >
              Building real-world, project-driven solutions with intelligent systems combining AI and cloud technologies. Focused on scalable, high-performance, and beautiful design.
            </motion.p>

            {/* Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.5 }}
              className="flex flex-col sm:flex-row items-center gap-4 justify-center lg:justify-start"
            >
              <Button
                onClick={() => scrollTo("projects")}
                className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold px-8 py-6 rounded-xl text-lg w-full sm:w-auto transition-all shadow-[0_4px_20px_rgba(99,102,241,0.25)] hover:shadow-[0_6px_25px_rgba(99,102,241,0.4)] flex items-center justify-center gap-2 cursor-pointer group"
              >
                View Projects
                <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                onClick={() => scrollTo("contact")}
                variant="outline"
                className="border-slate-200 hover:border-indigo-600/30 text-slate-700 hover:bg-indigo-50/50 hover:text-indigo-600 font-semibold px-8 py-6 rounded-xl text-lg w-full sm:w-auto transition-all glass shadow-sm flex items-center justify-center gap-2 cursor-pointer"
              >
                Get in Touch
              </Button>
            </motion.div>
          </div>

          {/* Profile Image & Floating Badges Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="lg:col-span-5 flex justify-center relative mt-8 lg:mt-0"
          >
            {/* Glow backing */}
            <div className="absolute inset-0 bg-gradient-to-tr from-indigo-300/20 to-purple-300/20 blur-[60px] rounded-full pointer-events-none" />

            <div className="relative group p-4 bg-white/70 backdrop-blur-md rounded-[2.5rem] border border-white shadow-[0_20px_50px_rgba(0,0,0,0.04)] hover:shadow-[0_30px_70px_rgba(0,0,0,0.08)] transition-all duration-500">
              <div className="w-64 h-64 md:w-80 md:h-80 rounded-[2rem] overflow-hidden border border-black/5 relative">
                <img
                  src="/avatar.png"
                  alt="Saksham Sharma"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 justify-center">
                  <span className="text-xs font-mono text-white bg-slate-900/60 backdrop-blur-md px-3 py-1 rounded-full">
                    GLA University B.Tech CSE
                  </span>
                </div>
              </div>

              {/* Floating Badge 1 - AI Engineer */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-4 -left-6 bg-white/95 border border-slate-100 shadow-md rounded-2xl p-3 flex items-center gap-2.5 backdrop-blur-sm"
              >
                <div className="p-2 bg-indigo-50 rounded-xl text-indigo-600">
                  <Sparkles size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium uppercase font-mono">Specialization</p>
                  <p className="text-xs font-bold text-slate-800">AI / ML Engineer</p>
                </div>
              </motion.div>

              {/* Floating Badge 2 - Cloud Architect */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.5 }}
                className="absolute -bottom-4 -right-6 bg-white/95 border border-slate-100 shadow-md rounded-2xl p-3 flex items-center gap-2.5 backdrop-blur-sm"
              >
                <div className="p-2 bg-emerald-50 rounded-xl text-emerald-600">
                  <CheckCircle2 size={16} />
                </div>
                <div className="text-left">
                  <p className="text-[10px] text-slate-400 font-medium uppercase font-mono">AWS Certified</p>
                  <p className="text-xs font-bold text-slate-800">Cloud Architect</p>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Floating Scroll Indicator */}
      <div className="absolute bottom-6 left-1/2 -translate-x-1/2 animate-bounce opacity-40 hidden md:block">
        <div className="w-[30px] h-[50px] rounded-full border-2 border-slate-400 flex justify-center p-2">
          <div className="w-1 h-3 bg-indigo-600 rounded-full animate-[pulse_1.5s_infinite]" />
        </div>
      </div>
    </section>
  );
}
