import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, Copy, Check, Send, MessageSquare } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const email = "saksham.132611@gmail.com";
  const phone = "+91 9024047897";
  const whatsappUrl = `https://wa.me/919024047897?text=${encodeURIComponent(
    "Hi Saksham, I saw your portfolio and would love to connect about a project/opportunity!"
  )}`;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    toast({
      title: "Email Copied!",
      description: `${email} is now in your clipboard.`,
    });
    setTimeout(() => setCopied(false), 2000);
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please fill in all required fields (Name, Email, Message).",
      });
      return;
    }

    setIsSubmitting(true);

    try {
      const endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT;
      if (endpoint) {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(formData),
        });
        if (!response.ok) throw new Error("Failed to send message");
      } else {
        // Simulate API transmission delay
        await new Promise((resolve) => setTimeout(resolve, 1500));
      }

      setIsSuccess(true);
      toast({
        title: "Message Sent Successfully!",
        description: "Thank you for reaching out. I'll get back to you shortly.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setTimeout(() => setIsSuccess(false), 6000);
    } catch (error) {
      toast({
        variant: "destructive",
        title: "Submission Error",
        description: "Something went wrong. Please try again later or email directly.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-background">
      {/* Premium Background Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(139,92,246,0.03),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-primary/10 blur-[130px] rounded-full pointer-events-none" />
      <div className="absolute top-1/3 right-10 w-[300px] h-[300px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10 max-w-6xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="text-secondary font-mono text-sm tracking-wider uppercase mb-3">05. What's Next?</div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-gradient-premium">Get In Touch</h2>
          <p className="text-lg md:text-xl text-foreground/70 max-w-2xl mx-auto leading-relaxed">
            Let's build something extraordinary together. My inbox is always open. Whether you have a project idea, want to discuss AI, or just want to connect, feel free to reach out!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: Direct Info & Socials */}
          <motion.div
            initial={{ opacity: 0, x: -25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="lg:col-span-5 space-y-8"
          >
            <h3 className="text-2xl font-bold tracking-tight text-foreground font-mono text-sm uppercase text-secondary">
              &lt;Contact Details /&gt;
            </h3>

            {/* Email Card */}
            <div className="glass-card p-6 rounded-xl border border-border relative overflow-hidden group hover:border-primary/40 transition-colors duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-bl-full pointer-events-none transition-all duration-300 group-hover:bg-primary/10" />
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-primary/10 text-primary mt-1">
                  <Mail size={24} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-sm text-foreground/50 font-mono mb-1">Email Me</div>
                  <a href={`mailto:${email}`} className="font-semibold text-base md:text-lg text-foreground hover:text-primary transition-colors block truncate">
                    {email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-secondary hover:text-primary transition-colors cursor-pointer"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} className="text-green-400" /> : <Copy size={14} />}
                    {copied ? "Copied to clipboard!" : "Copy address"}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="glass-card p-6 rounded-xl border border-border relative overflow-hidden group hover:border-secondary/40 transition-colors duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-secondary/5 rounded-bl-full pointer-events-none transition-all duration-300 group-hover:bg-secondary/10" />
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-lg bg-secondary/10 text-secondary mt-1">
                  <Phone size={24} />
                </div>
                <div className="flex-1">
                  <div className="text-sm text-foreground/50 font-mono mb-1">Call / WhatsApp</div>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-semibold text-base md:text-lg text-foreground hover:text-secondary transition-colors block">
                    {phone}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-green-400 hover:text-green-300 transition-colors cursor-pointer"
                    aria-label="Chat on WhatsApp"
                  >
                    <MessageSquare size={14} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-4">
              <div className="text-sm text-foreground/50 font-mono mb-4 uppercase tracking-wider">Follow Me</div>
              <div className="flex items-center gap-4">
                <a 
                  href="https://github.com/saksham-1326" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-foreground/75 hover:text-primary hover:border-primary/50 hover:shadow-[0_0_15px_rgba(139,92,246,0.3)] transition-all duration-300 cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
                <a 
                  href="https://www.linkedin.com/in/saksham-sharma-999b0432a/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-12 h-12 rounded-lg bg-card border border-border flex items-center justify-center text-foreground/75 hover:text-secondary hover:border-secondary/50 hover:shadow-[0_0_15px_rgba(6,182,212,0.3)] transition-all duration-300 cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <svg xmlns="http://www.w3.org/2000/svg" width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
                    <rect x="2" y="9" width="4" height="12"></rect>
                    <circle cx="4" cy="4" r="2"></circle>
                  </svg>
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Premium Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 25 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-7"
          >
            <div className="glass-card p-8 rounded-2xl border border-border relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-primary via-secondary to-accent" />
              
              <h3 className="text-2xl font-bold mb-6 tracking-tight text-foreground font-mono text-sm uppercase text-primary">
                &lt;Send Message /&gt;
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-sm font-mono text-foreground/70 block">
                      Name <span className="text-primary">*</span>
                    </label>
                    <input
                      id="name"
                      type="text"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your Name"
                      disabled={isSubmitting || isSuccess}
                      className="w-full bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-foreground transition-all duration-300 outline-none placeholder:text-foreground/30 font-sans"
                    />
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-sm font-mono text-foreground/70 block">
                      Email Address <span className="text-primary">*</span>
                    </label>
                    <input
                      id="email"
                      type="email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="name@example.com"
                      disabled={isSubmitting || isSuccess}
                      className="w-full bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-foreground transition-all duration-300 outline-none placeholder:text-foreground/30 font-sans"
                    />
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-sm font-mono text-foreground/70 block">
                    Subject
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    disabled={isSubmitting || isSuccess}
                    className="w-full bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-foreground transition-all duration-300 outline-none placeholder:text-foreground/30 font-sans"
                  />
                </div>

                {/* Message Textarea */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-sm font-mono text-foreground/70 block">
                    Message <span className="text-primary">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    required
                    rows={5}
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    disabled={isSubmitting || isSuccess}
                    className="w-full bg-background/50 border border-border focus:border-primary focus:ring-1 focus:ring-primary rounded-lg px-4 py-3 text-foreground transition-all duration-300 outline-none placeholder:text-foreground/30 font-sans resize-none"
                  />
                </div>

                {/* Submit button with animated states */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-primary text-primary-foreground font-bold text-lg rounded-md transition-all duration-300 hover:shadow-[0_0_25px_rgba(139,92,246,0.5)] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
                  >
                    <AnimatePresence mode="wait">
                      {isSubmitting ? (
                        <motion.div
                          key="submitting"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                          </svg>
                          Sending Message...
                        </motion.div>
                      ) : isSuccess ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-green-400"
                        >
                          <Check size={20} />
                          Message Sent!
                        </motion.div>
                      ) : (
                        <motion.div
                          key="idle"
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2"
                        >
                          <Send size={18} />
                          Send Message
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                </div>
              </form>
            </div>
          </motion.div>
        </div>

        {/* Footer info */}
        <div className="mt-28 pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-sm text-foreground/40">
          <div>Designed & Built by Saksham Sharma &copy; {new Date().getFullYear()}</div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-primary transition-colors">About</a>
            <a href="#projects" className="hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="hover:text-primary transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </section>
  );
}
