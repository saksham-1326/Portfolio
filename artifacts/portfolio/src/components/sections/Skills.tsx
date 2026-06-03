import { motion } from "framer-motion";
import { Code, BrainCircuit, Layout, Server, Cpu } from "lucide-react";

export default function Skills() {
  const categories = [
    {
      title: "Programming Languages",
      icon: Code,
      skills: [
        { name: "Python", level: 90 },
        { name: "TypeScript", level: 85 },
        { name: "JavaScript", level: 90 },
      ],
      color: "from-blue-500/10 to-indigo-500/10 text-indigo-700"
    },
    {
      title: "AI / Machine Learning",
      icon: BrainCircuit,
      skills: [
        { name: "PyTorch", level: 80 },
        { name: "RoBERTa / CLIP", level: 75 },
        { name: "Scikit-Learn", level: 85 },
        { name: "LIME (XAI)", level: 70 },
      ],
      color: "from-purple-500/10 to-indigo-500/10 text-purple-700"
    },
    {
      title: "Frontend Engineering",
      icon: Layout,
      skills: [
        { name: "React / Vite", level: 88 },
        { name: "TailwindCSS", level: 90 },
        { name: "HTML5 / CSS3", level: 95 },
      ],
      color: "from-pink-500/10 to-rose-500/10 text-rose-700"
    },
    {
      title: "Backend & Systems",
      icon: Server,
      skills: [
        { name: "Node.js / Express", level: 85 },
        { name: "SQL / Databases", level: 80 },
        { name: "System Design", level: 75 },
      ],
      color: "from-cyan-500/10 to-blue-500/10 text-cyan-700"
    },
    {
      title: "Cloud & Devops Tools",
      icon: Cpu,
      skills: [
        { name: "AWS Cloud Ops", level: 80 },
        { name: "Azure Services", level: 75 },
        { name: "Git / GitHub", level: 90 },
      ],
      color: "from-emerald-500/10 to-teal-500/10 text-teal-700"
    }
  ];

  return (
    <section id="skills" className="py-32 relative overflow-hidden">
      {/* Soft background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[400px] h-[400px] bg-indigo-50/50 blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-12 max-w-6xl relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center lg:text-left"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">03. Tech Arsenal</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-gradient-premium">
            Technical Expertise
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-transparent rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categories.map((category, index) => {
            const Icon = category.icon;
            return (
              <motion.div
                key={category.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="p-8 bg-white/70 border border-slate-100 hover:border-indigo-600/10 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_40px_rgba(99,102,241,0.05)] hover:-translate-y-1 transition-all duration-300 group flex flex-col justify-between"
              >
                <div>
                  <div className={`p-3 bg-gradient-to-br ${category.color} rounded-2xl w-fit mb-6 shadow-sm`}>
                    <Icon size={22} />
                  </div>
                  <h3 className="text-xl font-bold text-slate-800 mb-6 tracking-tight">
                    {category.title}
                  </h3>
                  
                  <div className="space-y-5">
                    {category.skills.map((skill) => (
                      <div key={skill.name} className="space-y-2">
                        <div className="flex justify-between text-sm font-medium text-slate-700">
                          <span>{skill.name}</span>
                          <span className="text-indigo-600/70 font-mono text-xs">{skill.level}%</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="h-1.5 w-full bg-slate-100 rounded-full overflow-hidden">
                          <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${skill.level}%` }}
                            viewport={{ once: true }}
                            transition={{ duration: 1, delay: 0.2 }}
                            className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full"
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
