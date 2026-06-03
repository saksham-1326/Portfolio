import { motion } from "framer-motion";
import { Github, ExternalLink, ShieldAlert, Sparkles, AlertTriangle } from "lucide-react";

export default function Projects() {
  const projects = [
    {
      title: "MisInfoX – Multimodal Fake News Detection",
      description: "AI-driven engine integrating CLIP for image-text consistency in news articles, applying RoBERTa for NLP classification, and using LIME for explainable model insights.",
      tags: ["AI", "NLP", "Computer Vision", "RoBERTa", "CLIP", "LIME"],
      github: "https://github.com/saksham-1326",
      demo: "https://github.com/saksham-1326",
      featured: true,
      gradient: "from-indigo-500 via-purple-500 to-pink-500",
      icon: ShieldAlert,
    },
    {
      title: "CogniGuard Lite – AI Scam Detection",
      description: "Real-time AI system analyzing conversational cues to identify scam intent. Employs contextual intent parsing with multilingual support.",
      tags: ["AI", "Security", "NLP", "Real-time"],
      github: "https://github.com/saksham-1326",
      demo: "https://github.com/saksham-1326",
      featured: false,
      gradient: "from-blue-500 to-indigo-600",
      icon: Sparkles,
    },
    {
      title: "Why Neural Networks Fail",
      description: "Deep dive research paper and code analysis examining overfitting, vanishing gradients, and the bias-variance tradeoff in modern DL structures.",
      tags: ["ML", "Research", "Deep Learning"],
      github: "https://github.com/saksham-1326",
      demo: "https://github.com/saksham-1326",
      featured: false,
      gradient: "from-pink-500 to-rose-500",
      icon: AlertTriangle,
    }
  ];

  return (
    <section id="projects" className="py-32 relative">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center lg:text-left"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">02. Selected Work</div>
          <h2 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-gradient-premium">
            Projects & Research
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-transparent rounded-full mx-auto lg:mx-0" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projects.map((project, index) => {
            const ProjectIcon = project.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-50px" }}
                transition={{ duration: 0.5, delay: index * 0.15 }}
                className={`p-6 bg-white/70 border border-slate-100 hover:border-indigo-600/10 rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_20px_45px_rgba(99,102,241,0.06)] hover:-translate-y-2 transition-all duration-500 flex flex-col group overflow-hidden ${
                  project.featured ? "md:col-span-2 lg:col-span-2" : ""
                }`}
              >
                {/* Visual Gradient Header ("Project Image") */}
                <div className={`relative h-48 w-full rounded-2xl bg-gradient-to-br ${project.gradient} overflow-hidden flex items-center justify-center mb-6`}>
                  {/* Subtle Grid Overlay */}
                  <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.1)_1px,transparent_1px)] bg-[size:20px_20px]" />
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    transition={{ duration: 0.3 }}
                    className="p-4 bg-white/20 backdrop-blur-md rounded-2xl text-white border border-white/20 shadow-lg relative z-10"
                  >
                    <ProjectIcon size={36} />
                  </motion.div>
                  {/* Overlay Glow */}
                  <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                </div>

                <div className="flex justify-between items-start mb-4">
                  <div className="text-indigo-600 font-mono text-xs uppercase tracking-wider font-bold">
                    Featured Project
                  </div>
                  <div className="flex items-center gap-3">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-indigo-600 transition-colors p-1.5 hover:bg-slate-50 rounded-lg"
                      aria-label="View Github Repository"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noreferrer"
                      className="text-slate-400 hover:text-indigo-600 transition-colors p-1.5 hover:bg-slate-50 rounded-lg"
                      aria-label="View Live Demo"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>

                <h3 className="text-2xl font-bold text-slate-800 mb-3 tracking-tight group-hover:text-indigo-600 transition-colors">
                  {project.title}
                </h3>
                <p className="text-slate-600 mb-8 leading-relaxed flex-grow text-sm md:text-base">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-xs font-mono px-3 py-1 rounded-full bg-indigo-50/70 text-indigo-600 border border-indigo-100/50 font-semibold"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
