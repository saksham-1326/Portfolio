import { motion, AnimatePresence } from "framer-motion";
import { useToast } from "@/hooks/use-toast";
import { Mail, Phone, Copy, Check, Send, MessageSquare, Github, Linkedin, Award } from "lucide-react";
import { useState } from "react";

export default function Contact() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "" });
  const [honeypot, setHoneypot] = useState("");
  const [errors, setErrors] = useState({ name: "", email: "", subject: "", message: "" });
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
    // Clear inline error when typing
    if (errors[name as keyof typeof errors]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    let valid = true;
    const newErrors = { name: "", email: "", subject: "", message: "" };

    if (!formData.name.trim()) {
      newErrors.name = "Full Name is required.";
      valid = false;
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email Address is required.";
      valid = false;
    } else {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(formData.email)) {
        newErrors.email = "Please enter a valid email address.";
        valid = false;
      }
    }

    if (!formData.subject.trim()) {
      newErrors.subject = "Subject is required.";
      valid = false;
    }

    if (!formData.message.trim()) {
      newErrors.message = "Message is required.";
      valid = false;
    }

    setErrors(newErrors);
    return valid;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      toast({
        variant: "destructive",
        title: "Validation Error",
        description: "Please correct the errors in the form.",
      });
      return;
    }

    setIsSubmitting(true);
    setIsSuccess(false);

    try {
      // Determine the API endpoint:
      // 1. If VITE_CONTACT_FORM_ENDPOINT is configured in env, use it.
      // 2. Otherwise, if we are in local development (port 5173 / localhost) and no endpoint is defined,
      //    we can route to the local Express API server (http://localhost:5000/api/contact).
      // 3. By default (if no custom endpoint is configured), we submit directly from the client's browser
      //    to FormSubmit.co's hashed endpoint. This passes Cloudflare bot protection since it runs in the user's browser.
      let endpoint = import.meta.env.VITE_CONTACT_FORM_ENDPOINT || "https://formsubmit.co/ajax/el/vowexi";
      
      if (!import.meta.env.VITE_CONTACT_FORM_ENDPOINT && typeof window !== "undefined") {
        const isLocalHost = window.location.hostname === "localhost" || window.location.hostname === "127.0.0.1";
        if (isLocalHost && window.location.port === "5173") {
          endpoint = "http://localhost:5000/api/contact";
        }
      }

      const response = await fetch(endpoint, {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          ...formData,
          _honeypot: honeypot, // hidden spam prevention honeypot
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to send message. Please try again.");
      }

      setIsSuccess(true);
      toast({
        title: "Message Sent!",
        description: "Message sent successfully. I'll get back to you soon.",
      });
      setFormData({ name: "", email: "", subject: "", message: "" });
      setHoneypot("");
    } catch (error: any) {
      toast({
        variant: "destructive",
        title: "Failed to send message",
        description: error.message || "Failed to send message. Please try again.",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="py-32 relative overflow-hidden bg-transparent">
      {/* Background Glow Effects */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(99,102,241,0.02),transparent_70%)] pointer-events-none" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-indigo-50/40 blur-[130px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 relative z-10 max-w-6xl">
        {/* Header Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-20"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">05. What's Next?</div>
          <h2 className="text-4xl md:text-6xl font-black mb-6 tracking-tight text-gradient-premium">Get In Touch</h2>
          <p className="text-lg md:text-xl text-slate-600 max-w-2xl mx-auto leading-relaxed">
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
            className="lg:col-span-5 space-y-6"
          >
            <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-600 font-bold">
              &lt;Contact Details /&gt;
            </h3>

            {/* Email Card */}
            <div className="bg-white/70 border border-slate-100 p-6 rounded-3xl relative overflow-hidden group hover:border-indigo-600/10 hover:shadow-[0_15px_30px_rgba(99,102,241,0.04)] transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/30 rounded-bl-full pointer-events-none transition-all duration-300 group-hover:bg-indigo-50/50" />
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 mt-1">
                  <Mail size={22} />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs text-slate-400 font-mono mb-1">Email Me</div>
                  <a href={`mailto:${email}`} className="font-bold text-base md:text-lg text-slate-800 hover:text-indigo-600 transition-colors block truncate">
                    {email}
                  </a>
                  <button
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-indigo-600 hover:text-indigo-700 transition-colors cursor-pointer font-bold"
                    aria-label="Copy email address"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copied ? "Copied address!" : "Copy address"}
                  </button>
                </div>
              </div>
            </div>

            {/* Phone & WhatsApp Card */}
            <div className="bg-white/70 border border-slate-100 p-6 rounded-3xl relative overflow-hidden group hover:border-indigo-600/10 hover:shadow-[0_15px_30px_rgba(99,102,241,0.04)] transition-all duration-300">
              <div className="absolute top-0 right-0 w-24 h-24 bg-indigo-50/30 rounded-bl-full pointer-events-none transition-all duration-300 group-hover:bg-indigo-50/50" />
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-2xl bg-indigo-50 text-indigo-600 mt-1">
                  <Phone size={22} />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-slate-400 font-mono mb-1">Call / WhatsApp</div>
                  <a href={`tel:${phone.replace(/\s+/g, '')}`} className="font-bold text-base md:text-lg text-slate-800 hover:text-indigo-600 transition-colors block">
                    {phone}
                  </a>
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 mt-3 text-xs font-mono text-emerald-600 hover:text-emerald-700 transition-colors cursor-pointer font-bold"
                    aria-label="Chat on WhatsApp"
                  >
                    <MessageSquare size={14} />
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Social Grid */}
            <div className="pt-4 space-y-4">
              <div className="text-xs text-slate-400 font-mono uppercase tracking-wider font-bold">Connect on Socials</div>
              <div className="grid grid-cols-3 gap-4">
                <a 
                  href="https://github.com/saksham-1326" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-4 bg-white/70 border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 hover:border-indigo-600/10 hover:shadow-[0_10px_25px_rgba(99,102,241,0.03)] transition-all duration-300 cursor-pointer"
                  aria-label="GitHub Profile"
                >
                  <Github size={20} />
                  <span className="text-[10px] font-mono font-bold">GitHub</span>
                </a>
                <a 
                  href="https://www.linkedin.com/in/saksham-sharma-999b0432a/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-4 bg-white/70 border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 hover:border-indigo-600/10 hover:shadow-[0_10px_25px_rgba(99,102,241,0.03)] transition-all duration-300 cursor-pointer"
                  aria-label="LinkedIn Profile"
                >
                  <Linkedin size={20} />
                  <span className="text-[10px] font-mono font-bold">LinkedIn</span>
                </a>
                <a 
                  href="https://leetcode.com/u/saksham_1326/" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="p-4 bg-white/70 border border-slate-100 rounded-2xl flex flex-col items-center justify-center gap-2 text-slate-600 hover:text-indigo-600 hover:border-indigo-600/10 hover:shadow-[0_10px_25px_rgba(99,102,241,0.03)] transition-all duration-300 cursor-pointer"
                  aria-label="LeetCode Profile"
                >
                  <Award size={20} />
                  <span className="text-[10px] font-mono font-bold">LeetCode</span>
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
            <div className="bg-white/80 border border-slate-100 p-8 rounded-[2rem] shadow-[0_20px_50px_rgba(0,0,0,0.02)] relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-indigo-500 to-purple-600" />
              
              <h3 className="text-sm font-mono uppercase tracking-wider text-indigo-600 mb-6 font-bold">
                &lt;Send Message /&gt;
              </h3>

              <form onSubmit={handleSubmit} className="space-y-6">
                {/* Honeypot field for basic spam protection (hidden from real users) */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="_honeypot"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                    tabIndex={-1}
                    autoComplete="off"
                  />
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Name Input */}
                  <div className="space-y-2">
                    <label htmlFor="name" className="text-xs font-mono text-slate-500 font-bold block">
                      Name <span className="text-indigo-600">*</span>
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
                      className={`w-full bg-white border ${
                        errors.name ? "border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500"
                      } focus:ring-4 focus:ring-indigo-500/10 rounded-xl px-4 py-3.5 text-slate-800 transition-all duration-300 outline-none placeholder:text-slate-400 text-sm font-medium`}
                    />
                    {errors.name && (
                      <p className="text-xs text-rose-500 font-mono mt-1">{errors.name}</p>
                    )}
                  </div>

                  {/* Email Input */}
                  <div className="space-y-2">
                    <label htmlFor="email" className="text-xs font-mono text-slate-500 font-bold block">
                      Email Address <span className="text-indigo-600">*</span>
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
                      className={`w-full bg-white border ${
                        errors.email ? "border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500"
                      } focus:ring-4 focus:ring-indigo-500/10 rounded-xl px-4 py-3.5 text-slate-800 transition-all duration-300 outline-none placeholder:text-slate-400 text-sm font-medium`}
                    />
                    {errors.email && (
                      <p className="text-xs text-rose-500 font-mono mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>

                {/* Subject Input */}
                <div className="space-y-2">
                  <label htmlFor="subject" className="text-xs font-mono text-slate-500 font-bold block">
                    Subject <span className="text-indigo-600">*</span>
                  </label>
                  <input
                    id="subject"
                    type="text"
                    name="subject"
                    required
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="What's this about?"
                    disabled={isSubmitting || isSuccess}
                    className={`w-full bg-white border ${
                      errors.subject ? "border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500"
                    } focus:ring-4 focus:ring-indigo-500/10 rounded-xl px-4 py-3.5 text-slate-800 transition-all duration-300 outline-none placeholder:text-slate-400 text-sm font-medium`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-rose-500 font-mono mt-1">{errors.subject}</p>
                  )}
                </div>

                {/* Message Textarea */}
                <div className="space-y-2">
                  <label htmlFor="message" className="text-xs font-mono text-slate-500 font-bold block">
                    Message <span className="text-indigo-600">*</span>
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
                    className={`w-full bg-white border ${
                      errors.message ? "border-rose-500 focus:ring-rose-500/10" : "border-slate-200 focus:border-indigo-500"
                    } focus:ring-4 focus:ring-indigo-500/10 rounded-xl px-4 py-3.5 text-slate-800 transition-all duration-300 outline-none placeholder:text-slate-400 text-sm font-medium resize-none`}
                  />
                  {errors.message && (
                    <p className="text-xs text-rose-500 font-mono mt-1">{errors.message}</p>
                  )}
                </div>

                {/* Submit button with animated states */}
                <div className="pt-2">
                  <button
                    type="submit"
                    disabled={isSubmitting || isSuccess}
                    className="w-full inline-flex items-center justify-center gap-2 px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base rounded-xl transition-all duration-300 hover:shadow-[0_6px_25px_rgba(99,102,241,0.3)] disabled:opacity-75 disabled:cursor-not-allowed cursor-pointer"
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
                          Sending message...
                        </motion.div>
                      ) : isSuccess ? (
                        <motion.div
                          key="success"
                          initial={{ opacity: 0, scale: 0.8 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0 }}
                          className="flex items-center gap-2 text-emerald-400"
                        >
                          <Check size={20} />
                          Message sent successfully. I'll get back to you soon.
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
        <div className="mt-28 pt-8 border-t border-slate-200 flex flex-col md:flex-row items-center justify-between gap-4 font-mono text-sm text-slate-400">
          <div>Designed & Built by Saksham Sharma &copy; {new Date().getFullYear()}</div>
          <div className="flex gap-6">
            <a href="#about" className="hover:text-indigo-600 transition-colors">About</a>
            <a href="#projects" className="hover:text-indigo-600 transition-colors">Projects</a>
            <a href="#contact" className="hover:text-indigo-600 transition-colors">Contact</a>
          </div>
        </div>
      </div>
    </section>
  );
}
