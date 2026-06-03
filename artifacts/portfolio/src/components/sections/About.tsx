import { motion } from "framer-motion";
import { BookOpen, Award, Terminal, Code2, Cpu, Globe } from "lucide-react";

export default function About() {
  const coreFocus = [
    { name: "Artificial Intelligence", desc: "Machine Learning, NLP, Computer Vision (RoBERTa, CLIP)", icon: Cpu },
    { name: "Cloud & Devops", desc: "Scalable architectures, AWS Practitioner, Azure deployments", icon: Globe },
    { name: "Full Stack Builder", desc: "Modern interactive web applications and system design", icon: Code2 },
  ];

  return (
    <section id="about" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center lg:text-left"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">01. About Me</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-gradient-premium">
            My Backstory
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-transparent rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          {/* Bio Card (Left Columns) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 p-8 md:p-10 glass-card rounded-3xl flex flex-col justify-between hover:shadow-[0_15px_40px_rgba(99,102,241,0.05)] transition-all duration-300 border border-slate-100"
          >
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-slate-800 tracking-tight">
                Hey, I'm Saksham. I engineer intelligent systems.
              </h3>
              <div className="space-y-4 text-base md:text-lg text-slate-600/90 leading-relaxed">
                <p>
                  I am currently pursuing my B.Tech in Computer Science Engineering at GLA University (2024–2028). I'm driven by a passion for solving real-world, project-driven engineering problems.
                </p>
                <p>
                  My interests sit at the intersection of Artificial Intelligence, Machine Learning, and cloud technologies. I enjoy engineering scalable backend architectures, understanding neural network optimization, and designing systems that incorporate AI for security and information validation.
                </p>
                <p>
                  I have spent time in collaborative and highly competitive settings, winning hackathons, publishing projects, and participating in academic exchanges such as the visiting student programme at IIT Gandhinagar.
                </p>
              </div>
            </div>

            <div className="mt-8 pt-8 border-t border-slate-100/80 flex flex-wrap items-center gap-6 text-sm font-mono text-slate-500">
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Problem Solver
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                AI Researcher
              </span>
              <span className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-indigo-500" />
                Tech Enthusiast
              </span>
            </div>
          </motion.div>

          {/* Education & Achievements Fast Facts (Right Columns) */}
          <div className="lg:col-span-4 flex flex-col gap-6">
            {/* Fact Card 1 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="p-6 bg-white/80 border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] rounded-3xl flex gap-4 hover:shadow-[0_15px_35px_rgba(99,102,241,0.05)] transition-all duration-300"
            >
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl h-fit">
                <BookOpen size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-800">Academic Background</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  GLA University (B.Tech CSE) & IIT Gandhinagar Visiting Student (Sem 3)
                </p>
              </div>
            </motion.div>

            {/* Fact Card 2 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="p-6 bg-white/80 border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] rounded-3xl flex gap-4 hover:shadow-[0_15px_35px_rgba(99,102,241,0.05)] transition-all duration-300"
            >
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl h-fit">
                <Award size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-800">Hackathon Winner</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Secured Rank 1 in Smart India Hackathon (SIH) and other national levels
                </p>
              </div>
            </motion.div>

            {/* Fact Card 3 */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="p-6 bg-white/80 border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.02)] rounded-3xl flex gap-4 hover:shadow-[0_15px_35px_rgba(99,102,241,0.05)] transition-all duration-300"
            >
              <div className="p-3 bg-indigo-50 text-indigo-600 rounded-2xl h-fit">
                <Terminal size={20} />
              </div>
              <div className="space-y-1">
                <h4 className="font-bold text-slate-800">AWS & Azure Ops</h4>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Certified Cloud Practitioner capable of designing secure hybrid systems
                </p>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Core Domains Grid */}
        <div className="mt-16 space-y-6">
          <h3 className="text-xl font-bold text-slate-800 tracking-tight font-mono text-center lg:text-left">
            &lt;Core Focus Areas /&gt;
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {coreFocus.map((domain, idx) => {
              const Icon = domain.icon;
              return (
                <motion.div
                  key={domain.name}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.1 }}
                  className="p-6 bg-white/70 border border-slate-100 hover:border-indigo-600/20 shadow-[0_4px_20px_rgba(0,0,0,0.01)] rounded-2xl flex flex-col gap-3 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="p-2.5 bg-indigo-50 text-indigo-600 rounded-xl w-fit group-hover:bg-indigo-600 group-hover:text-white transition-all duration-300">
                    <Icon size={20} />
                  </div>
                  <h4 className="font-bold text-slate-800 text-lg">{domain.name}</h4>
                  <p className="text-sm text-slate-500 leading-relaxed">{domain.desc}</p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
