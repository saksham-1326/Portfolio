import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";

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

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-6 text-lg text-foreground/80"
          >
            <p>
              I am a B.Tech CSE student at GLA University (2024–2028) with a strong focus on building real-world, project-driven solutions. 
            </p>
            <p>
              My expertise spans across AI, Machine Learning, and cloud-based systems. I'm deeply interested in designing scalable, intelligent architectures that combine the predictive power of AI with the robustness of modern cloud technologies.
            </p>
            <p>
              When I'm not coding, I'm analyzing why neural networks fail or developing new ways to apply contextual AI to security and information integrity.
            </p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
            {skills.map((skill, index) => (
              <motion.div
                key={skill.name}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.4, delay: 0.1 * index }}
              >
                <Card className="glass-card border-none overflow-hidden group hover:border-primary/50 transition-colors duration-300">
                  <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full min-h-[120px]">
                    <div className="text-xs font-mono text-secondary mb-2 opacity-70 uppercase tracking-wider">{skill.category}</div>
                    <div className="font-semibold">{skill.name}</div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
