import { motion } from "framer-motion";

export default function Projects() {
  const projects = [
    {
      title: "MisInfoX – Multimodal Fake News Detection",
      description: "Engine integrating CLIP for image-text consistency in news articles, applying RoBERTa for NLP-based fake news classification, and using LIME for explainable AI insights.",
      tags: ["AI", "NLP", "Computer Vision", "RoBERTa", "CLIP", "LIME"],
      github: "https://github.com/saksham-1326",
      featured: true,
    },
    {
      title: "CogniGuard Lite – AI Scam Detection",
      description: "Real-time AI system that analyzes live conversations to identify scam patterns. Uses contextual and behavioral AI for intent detection with multilingual support.",
      tags: ["AI", "Security", "NLP", "Real-time"],
      github: "https://github.com/saksham-1326",
      featured: false,
    },
    {
      title: "Why Neural Networks Fail",
      description: "Deep dive ML analysis analyzing overfitting, vanishing gradients, and the bias-variance tradeoff in modern deep learning architectures.",
      tags: ["ML", "Research", "Deep Learning"],
      github: "https://github.com/saksham-1326",
      featured: false,
    }
  ];

  return (
    <section id="projects" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
            <span className="text-primary font-mono text-2xl">02.</span> Projects
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.2 }}
              className={`glass-card rounded-xl p-8 flex flex-col relative group overflow-hidden ${project.featured ? 'md:col-span-2 lg:col-span-2' : ''}`}
            >
              <div className="absolute inset-0 bg-gradient-to-br from-primary/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              
              <div className="flex justify-between items-start mb-6 relative z-10">
                <div className="text-secondary font-mono text-sm">&lt;Project /&gt;</div>
                <a href={project.github} target="_blank" rel="noreferrer" className="text-muted-foreground hover:text-primary transition-colors">
                  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round">
                    <path d="M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 0 0-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0 0 20 4.77 5.07 5.07 0 0 0 19.91 1S18.73.65 16 2.48a13.38 13.38 0 0 0-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 0 0 5 4.77a5.44 5.44 0 0 0-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 0 0 9 18.13V22"></path>
                  </svg>
                </a>
              </div>

              <h3 className="text-2xl font-bold mb-3 relative z-10 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-foreground/70 mb-8 flex-grow relative z-10 leading-relaxed">
                {project.description}
              </p>

              <div className="flex flex-wrap gap-2 mt-auto relative z-10">
                {project.tags.map(tag => (
                  <span key={tag} className="text-xs font-mono px-3 py-1 rounded-full bg-secondary/10 text-secondary border border-secondary/20">
                    {tag}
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
