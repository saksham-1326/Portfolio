import { Link } from "wouter";
import { motion } from "framer-motion";
import { AlertTriangle, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center bg-background text-foreground relative overflow-hidden px-4">
      {/* Background glow effects */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-primary/10 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[300px] h-[300px] bg-secondary/15 blur-[100px] rounded-full pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card max-w-md w-full p-8 rounded-2xl border border-border text-center relative z-10"
      >
        <div className="inline-flex p-4 rounded-full bg-primary/10 text-primary mb-6">
          <AlertTriangle size={48} />
        </div>
        
        <h1 className="text-4xl font-black mb-2 tracking-tighter">404</h1>
        <h2 className="text-xl font-bold text-muted-foreground mb-4">Page Not Found</h2>
        
        <p className="text-foreground/70 mb-8 leading-relaxed">
          The page you are looking for doesn't exist or has been moved. Let's get you back on track.
        </p>

        <Link href="/">
          <span className="inline-flex items-center justify-center gap-2 px-6 py-3.5 bg-primary text-primary-foreground font-bold rounded-md transition-all duration-300 hover:shadow-[0_0_20px_rgba(139,92,246,0.5)] cursor-pointer w-full">
            <Home size={18} />
            Return Home
          </span>
        </Link>
      </motion.div>
    </div>
  );
}
