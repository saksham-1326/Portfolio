import { Link } from "wouter";
import { motion } from "framer-motion";
import { AlertTriangle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-indigo-300/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-purple-300/15 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card max-w-md w-full p-8 rounded-3xl border border-slate-100 text-center relative z-10"
      >
        <div className="inline-flex p-4 rounded-full bg-indigo-50 text-indigo-600 mb-6">
          <AlertTriangle size={48} />
        </div>
        
        <h1 className="text-4xl font-black mb-2 tracking-tighter text-slate-800">404</h1>
        <h2 className="text-xl font-bold text-slate-400 mb-4 font-mono">Page Not Found</h2>
        
        <p className="text-slate-600 mb-8 leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <Link href="/">
          <span className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-xl transition-all duration-300 shadow-[0_4px_20px_rgba(99,102,241,0.2)] hover:shadow-[0_6px_25px_rgba(99,102,241,0.3)] cursor-pointer w-full">
            <Home size={18} />
            Return Home
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
