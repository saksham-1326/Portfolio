import React, { Suspense, useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Button } from "@/components/ui/button";
import { WebGLErrorBoundary } from "@/components/WebGLErrorBoundary";
import { Download, ArrowRight, Cpu, Cloud, Code2, Terminal } from "lucide-react";

// Lazy load ParticleCanvas to optimize initial bundle size
const ParticleCanvas = React.lazy(() => import("./ParticleCanvas"));

// Helper to determine the indefinite article for a given role name
const getIndefiniteArticle = (word: string) => {
  const firstLetter = word.charAt(0).toLowerCase();
  return ["a", "e", "i", "o", "u"].includes(firstLetter) ? "an" : "a";
};

export default function Hero() {
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["AI Engineer", "Full Stack Builder", "Problem Solver", "System Architect"];
  const [consoleLines, setConsoleLines] = useState<string[]>([]);

  useEffect(() => {
    const timer = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 3000);
    return () => clearInterval(timer);
  }, []);

  useEffect(() => {
    const fullSequence = [
      { delay: 500, line: "> pnpm test" },
      { delay: 1200, line: "PASS  tests/saksham.test.ts (0.8s)" },
      { delay: 1800, line: "  ✓ AI/ML modules loaded" },
      { delay: 2400, line: "  ✓ cloud architecture initialized" },
      { delay: 3000, line: "  ✓ full stack builder active" },
      { delay: 3500, line: "Tests: 3 passed, 3 total" },
    ];

    let timers: NodeJS.Timeout[] = [];
    let loopInterval: NodeJS.Timeout;

    const runSequence = () => {
      setConsoleLines([]);
      fullSequence.forEach((item) => {
        const t = setTimeout(() => {
          setConsoleLines((prev) => [...prev, item.line]);
        }, item.delay);
        timers.push(t);
      });
    };

    runSequence();

    loopInterval = setInterval(() => {
      timers.forEach(clearTimeout);
      timers = [];
      runSequence();
    }, 10000);

    return () => {
      timers.forEach(clearTimeout);
      clearInterval(loopInterval);
    };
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
              <span>I am {getIndefiniteArticle(roles[roleIndex])}</span>
              <div className="relative overflow-hidden inline-block h-full min-w-[280px] md:min-w-[420px] text-left">
                <AnimatePresence mode="wait">
                  <motion.span
                    key={roleIndex}
                    initial={{ y: 20, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -20, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="absolute text-indigo-600 font-extrabold whitespace-nowrap"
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
              {/* Sleek Terminal / IDE Window */}
              <div className="w-72 h-72 md:w-96 md:h-96 rounded-[2rem] overflow-hidden border border-slate-800 bg-slate-950 font-mono text-[10px] md:text-xs text-slate-300 relative flex flex-col shadow-inner">
                {/* Terminal Header */}
                <div className="flex items-center justify-between px-4 py-3 bg-slate-900/80 border-b border-slate-800/80 select-none">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-rose-500/90 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-amber-500/90 inline-block"></span>
                    <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/90 inline-block"></span>
                  </div>
                  <span className="text-[10px] text-slate-500 font-semibold tracking-wider font-mono">saksham.json</span>
                  <div className="w-10"></div>
                </div>
                {/* Terminal Body */}
                <div className="flex-1 p-5 overflow-y-auto space-y-2 bg-slate-950/90 leading-normal text-left">
                  <div>
                    <span className="text-pink-500 font-medium">const</span> <span className="text-indigo-400">developer</span> = &#123;
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">name:</span> <span className="text-emerald-400">"Saksham Sharma"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">role:</span> <span className="text-emerald-400">"AI & Full Stack Engineer"</span>,
                  </div>
                  <div className="pl-4">
                    <span className="text-slate-400">education:</span> &#123;
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">degree:</span> <span className="text-emerald-400">"B.Tech CSE"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">university:</span> <span className="text-emerald-400">"GLA University"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">visitingStudent:</span> <span className="text-emerald-400">"IIT Gandhinagar"</span>
                  </div>
                  <div className="pl-4">&#125;,</div>
                  <div className="pl-4">
                    <span className="text-slate-400">achievements:</span> &#123;
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">smartIndiaHackathon:</span> <span className="text-amber-400">"Rank 1 Winner"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-slate-400">awsCertified:</span> <span className="text-amber-500">true</span>
                  </div>
                  <div className="pl-4">&#125;,</div>
                  <div className="pl-4">
                    <span className="text-slate-400">techStack:</span> <span className="text-indigo-400">[</span>
                  </div>
                  <div className="pl-8">
                    <span className="text-emerald-400">"React/Next.js"</span>, <span className="text-emerald-400">"Python/PyTorch"</span>,
                  </div>
                  <div className="pl-8">
                    <span className="text-emerald-400">"AWS Cloud"</span>, <span className="text-emerald-400">"Docker/DevOps"</span>
                  </div>
                  <div className="pl-4"><span className="text-indigo-400">]</span></div>
                  <div>&#125;;<span className="inline-block w-1.5 h-3 bg-indigo-500 animate-[pulse_1s_infinite] ml-1 align-middle"></span></div>
                </div>

                {/* Animated Simulated Console Output */}
                <div className="border-t border-slate-800/80 bg-slate-950 p-4 font-mono text-[9px] md:text-[10px] text-slate-400 text-left h-24 overflow-hidden flex flex-col justify-start select-none">
                  <div className="flex-1 space-y-1 overflow-y-auto scrollbar-none">
                    {consoleLines.map((line, idx) => {
                      if (line.startsWith(">")) {
                        return (
                          <div key={idx} className="text-slate-300 flex items-center gap-1">
                            <span className="text-indigo-400 font-bold">saksham@portfolio:~$</span>
                            <span>{line.substring(2)}</span>
                          </div>
                        );
                      }
                      if (line.startsWith("PASS")) {
                        return (
                          <div key={idx} className="text-emerald-400 font-bold flex items-center gap-1.5 mt-0.5">
                            <span className="px-1 py-0.2 bg-emerald-500/20 text-[8px] rounded uppercase font-extrabold tracking-wider">PASS</span>
                            <span>{line.substring(5)}</span>
                          </div>
                        );
                      }
                      if (line.trim().startsWith("✓")) {
                        return (
                          <div key={idx} className="text-slate-300 pl-3 flex items-center gap-1.5">
                            <span className="text-emerald-500 font-bold">✓</span>
                            <span>{line.replace("✓", "").trim()}</span>
                          </div>
                        );
                      }
                      return (
                        <div key={idx} className="text-slate-400 text-[8px] md:text-[9px] pl-3 border-l border-slate-800 mt-0.5">
                          {line}
                        </div>
                      );
                    })}
                    <span className="inline-block w-1 h-3 bg-indigo-500 animate-pulse ml-0.5 align-middle" />
                  </div>
                </div>

                {/* Glow bar at bottom */}
                <div className="h-1 bg-gradient-to-r from-indigo-500/20 via-purple-500/20 to-pink-500/20" />
              </div>

              {/* Floating Specialty badge 1 - Cpu (AI/ML) */}
              <motion.div
                animate={{ y: [0, -10, 0] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-6 -left-6 bg-white/95 border border-slate-100 shadow-md rounded-full p-3.5 text-indigo-600 backdrop-blur-sm z-20 flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                title="AI & Machine Learning"
              >
                <Cpu size={20} className="animate-pulse" />
              </motion.div>

              {/* Floating Specialty badge 2 - Terminal (DevOps) */}
              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 4.8, repeat: Infinity, ease: "easeInOut", delay: 0.3 }}
                className="absolute -top-6 -right-6 bg-white/95 border border-slate-100 shadow-md rounded-full p-3.5 text-purple-600 backdrop-blur-sm z-20 flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                title="DevOps & Cloud Infrastructure"
              >
                <Terminal size={20} />
              </motion.div>

              {/* Floating Specialty badge 3 - Code2 (Full Stack) */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 4.2, repeat: Infinity, ease: "easeInOut", delay: 0.6 }}
                className="absolute -bottom-6 -left-6 bg-white/95 border border-slate-100 shadow-md rounded-full p-3.5 text-blue-600 backdrop-blur-sm z-20 flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                title="Full Stack Software Development"
              >
                <Code2 size={20} />
              </motion.div>

              {/* Floating Specialty badge 4 - Cloud (AWS) */}
              <motion.div
                animate={{ y: [0, 10, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: "easeInOut", delay: 0.9 }}
                className="absolute -bottom-6 -right-6 bg-white/95 border border-slate-100 shadow-md rounded-full p-3.5 text-emerald-600 backdrop-blur-sm z-20 flex items-center justify-center hover:scale-110 transition-transform duration-300 cursor-pointer"
                title="AWS Cloud Architecture"
              >
                <Cloud size={20} className="animate-pulse" />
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
