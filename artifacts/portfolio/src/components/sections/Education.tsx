import { motion } from "framer-motion";
import { Award, BookOpen, GraduationCap, Briefcase, ShieldAlert } from "lucide-react";

export default function Education() {
  const education = [
    {
      title: "B.Tech Computer Science Engineering",
      org: "GLA University",
      period: "2024–2028",
      desc: "Specializing in Intelligent Systems and Machine Learning. Active in developer groups and leading AI projects.",
      icon: GraduationCap,
      color: "border-indigo-200 text-indigo-600 bg-indigo-50",
    },
    {
      title: "CBSE 12th (PCM)",
      org: "S.R. Public School, Kota",
      period: "2023 - 2024",
      desc: "Completed secondary education with focused subjects in Physics, Chemistry, and Mathematics.",
      icon: BookOpen,
      color: "border-slate-200 text-slate-600 bg-slate-50",
    }
  ];

  const certifications = [
    { name: "AWS Cloud Practitioner", issuer: "AWS (Skillsoft)", year: "2025" },
    { name: "Microsoft Certified: Azure Fundamentals", issuer: "Microsoft", year: "2025" },
    { name: "Introduction to Networking", issuer: "NVIDIA", year: "2025" },
    { name: "Developing Interpersonal Skills", issuer: "IBM", year: "2025" },
    { name: "Crash Course on Python", issuer: "Google", year: "2025" },
  ];

  return (
    <section id="education" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center lg:text-left"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">04. Education & Certifications</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-gradient-premium font-sans">
            Academic Background
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-transparent rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          {/* Timeline Column */}
          <div className="lg:col-span-7">
            <h3 className="text-2xl font-bold mb-10 text-slate-800 tracking-tight flex items-center gap-3">
              <GraduationCap className="text-indigo-600" />
              Academic Timeline
            </h3>
            
            <div className="space-y-12 relative before:absolute before:inset-0 before:left-6 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-indigo-600 before:to-slate-100">
              {education.map((item, index) => {
                const ItemIcon = item.icon;
                return (
                  <motion.div 
                    key={index}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: index * 0.2 }}
                    className="relative flex gap-8 items-start pl-2"
                  >
                    {/* Timeline Node */}
                    <div className={`flex items-center justify-center w-10 h-10 rounded-full border-2 ${item.color} shadow-sm shrink-0 z-10`}>
                      <ItemIcon size={18} />
                    </div>
                    
                    {/* Content Card */}
                    <div className="flex-grow p-6 bg-white/70 border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.01)] rounded-2xl hover:shadow-[0_15px_35px_rgba(99,102,241,0.04)] hover:-translate-y-0.5 transition-all duration-300">
                      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-3">
                        <span className="font-mono text-indigo-600 text-xs font-bold uppercase tracking-wider bg-indigo-50 px-2 py-0.5 rounded-full w-fit">
                          {item.period}
                        </span>
                        <span className="text-sm font-semibold text-slate-400 mt-1 sm:mt-0 font-mono">
                          {item.org}
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-lg mb-2">{item.title}</h4>
                      <p className="text-slate-500 text-sm leading-relaxed">{item.desc}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>

          {/* Certifications Column */}
          <div className="lg:col-span-5">
            <h3 className="text-2xl font-bold mb-10 text-slate-800 tracking-tight flex items-center gap-3">
              <Award className="text-indigo-600" />
              Certifications
            </h3>

            <div className="flex flex-col gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-4 bg-white/80 border border-slate-100 hover:border-indigo-600/10 rounded-2xl flex items-center justify-between group hover:shadow-[0_10px_30px_rgba(99,102,241,0.03)] transition-all duration-300"
                >
                  <div className="space-y-1">
                    <h4 className="font-bold text-slate-800 text-sm tracking-tight group-hover:text-indigo-600 transition-colors">
                      {cert.name}
                    </h4>
                    <p className="text-xs text-slate-400 font-mono">{cert.issuer}</p>
                  </div>
                  <span className="font-mono text-xs font-semibold text-indigo-600/70 bg-indigo-50/50 px-2 py-1 rounded-md">
                    {cert.year}
                  </span>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
