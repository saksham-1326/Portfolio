import { motion } from "framer-motion";

const skills = [
  { name: "Python", category: "Language" },
  { name: "AI/ML", category: "Domain" },
  { name: "Full Stack", category: "Domain" },
  { name: "Cloud Architecture", category: "Domain" },
  { name: "System Design", category: "Skill" },
  { name: "UI/UX", category: "Skill" },
];

export default function About() {
  return (
    <section id="about" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
            <span className="text-primary font-mono text-2xl">01.</span> About Me
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Profile Image Column */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-4 flex justify-center"
          >
            <div className="relative group w-64 h-64 md:w-80 md:h-80 rounded-2xl overflow-hidden border-2 border-primary/30 shadow-[0_0_30px_rgba(139,92,246,0.15)] hover:border-primary/80 hover:shadow-[0_0_50px_rgba(139,92,246,0.35)] transition-all duration-500">
              <img 
                src="/avatar.png" 
                alt="Saksham Sharma" 
                className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-background/90 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6 justify-center">
                <span className="text-sm font-mono text-secondary">AI Engineer & Builder</span>
              </div>
            </div>
          </motion.div>

          {/* About Text and Skills Column */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-8 space-y-8"
          >
            <div className="space-y-4 text-lg text-foreground/80 leading-relaxed">
              <p>
                I am a B.Tech CSE student at GLA University (2024–2028) with a strong focus on building real-world, project-driven solutions. 
              </p>
              <p>
                My expertise spans across AI, Machine Learning, and cloud-based systems. I'm deeply interested in designing scalable, intelligent architectures that combine the predictive power of AI with the robustness of modern cloud technologies.
              </p>
              <p>
                When I'm not coding, I'm analyzing why neural networks fail or developing new ways to apply contextual AI to security and information integrity.
              </p>
            </div>

            <div>
              <h3 className="text-xl font-bold mb-4 text-secondary font-mono text-sm uppercase tracking-wider">&lt;Core Expertise /&gt;</h3>
              <div className="flex flex-wrap gap-3">
                {skills.map((skill) => (
                  <span 
                    key={skill.name} 
                    className="px-4 py-2 rounded-lg bg-card border border-border hover:border-primary/50 text-foreground transition-colors font-medium flex items-center gap-2"
                  >
                    <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                    {skill.name}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
