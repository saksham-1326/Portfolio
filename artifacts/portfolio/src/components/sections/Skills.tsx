import { motion } from "framer-motion";

export default function Skills() {
  const categories = [
    {
      title: "Programming",
      items: ["Python", "JavaScript", "TypeScript"]
    },
    {
      title: "AI/ML",
      items: ["PyTorch", "TensorFlow", "Scikit-Learn", "CLIP", "RoBERTa", "LIME"]
    },
    {
      title: "Cloud & Ops",
      items: ["AWS", "Google Cloud", "Azure", "GitHub"]
    },
    {
      title: "Core Competencies",
      items: ["System Design", "Problem Solving", "UI/UX Designing", "Leadership"]
    }
  ];

  return (
    <section id="skills" className="py-24 relative overflow-hidden">
      {/* Background glow */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-[500px] h-[500px] bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-4 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
            <span className="text-primary font-mono text-2xl">03.</span> Tech Arsenal
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((category, index) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="glass-card p-8 rounded-xl"
            >
              <h3 className="text-xl font-bold mb-6 text-foreground/90 font-mono tracking-tight">{category.title}</h3>
              <div className="flex flex-wrap gap-3">
                {category.items.map(item => (
                  <span 
                    key={item} 
                    className="px-4 py-2 rounded-md bg-white/5 border border-white/10 hover:border-primary/50 hover:bg-primary/10 transition-colors cursor-default"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
