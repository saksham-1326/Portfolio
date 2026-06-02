import { motion } from "framer-motion";

export default function Contact() {
  return (
    <section id="contact" className="py-32 relative overflow-hidden">
      <div className="absolute inset-0 bg-primary/5 pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/20 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 text-center max-w-3xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="text-secondary font-mono text-sm mb-4">05. What's Next?</div>
          <h2 className="text-5xl md:text-7xl font-black mb-8">Get In Touch</h2>
          <p className="text-xl text-foreground/70 mb-12 leading-relaxed">
            Let's Build Something Extraordinary Together. Whether you have a question, a project idea, or just want to connect, my inbox is open.
          </p>

          <a 
            href="mailto:saksham.132611@gmail.com"
            className="inline-block px-10 py-5 bg-transparent border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground font-bold text-lg rounded-md transition-all duration-300 hover:shadow-[0_0_30px_rgba(139,92,246,0.5)]"
          >
            Say Hello
          </a>

          <div className="mt-24 flex items-center justify-center gap-8">
            <a href="https://github.com/saksham-1326" target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-primary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
              </svg>
            </a>
            <a href="https://linkedin.com/in/saksham-sharma999b0432a" target="_blank" rel="noreferrer" className="text-foreground/50 hover:text-secondary transition-colors">
              <svg xmlns="http://www.w3.org/2000/svg" width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                <rect x="2" y="9" width="4" height="12"></rect>
                <circle cx="4" cy="4" r="2"></circle>
              </svg>
            </a>
          </div>
          
          <div className="mt-16 font-mono text-sm text-foreground/40">
            Designed & Built by Saksham Sharma &copy; {new Date().getFullYear()}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
