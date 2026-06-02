import { motion } from "framer-motion";

export default function Education() {
  const education = [
    {
      title: "B.Tech Computer Science Engineering",
      org: "GLA University",
      period: "2024–2028",
      glow: "border-primary"
    },
    {
      title: "CBSE 12th (PCM)",
      org: "School",
      period: "2024",
      glow: "border-secondary"
    }
  ];

  const certifications = [
    "AWS Cloud Practitioner 2022 – Skillsoft/AWS (2025)",
    "Microsoft Azure Certified",
    "Introduction to Networking – NVIDIA (2025)",
    "Developing Interpersonal Skills – IBM (2025)",
    "Crash Course on Python – Google (2025)",
    "Participation – Adobe India Hackathon (Python)",
  ];

  return (
    <section id="education" className="py-24 relative">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16"
        >
          <h2 className="text-4xl md:text-5xl font-bold mb-6 flex items-center gap-4">
            <span className="text-primary font-mono text-2xl">04.</span> Education
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mb-8" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h3 className="text-2xl font-bold mb-8 text-foreground/80">Academic Timeline</h3>
            <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-primary before:via-secondary before:to-transparent">
              {education.map((item, index) => (
                <motion.div 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.2 }}
                  className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                >
                  <div className={`flex items-center justify-center w-10 h-10 rounded-full border-4 ${item.glow} bg-background text-foreground shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-lg relative z-10`}>
                    <div className={`w-2 h-2 rounded-full ${item.glow.replace('border-', 'bg-')}`} />
                  </div>
                  <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] glass-card p-6 rounded-xl">
                    <div className="flex flex-col mb-2">
                      <span className="font-mono text-secondary text-sm">{item.period}</span>
                      <h4 className="font-bold text-xl">{item.title}</h4>
                    </div>
                    <div className="text-foreground/70">{item.org}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>

          <div>
            <h3 className="text-2xl font-bold mb-8 text-foreground/80">Certifications & Workshops</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {certifications.map((cert, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                  className="p-4 glass rounded-lg border-l-2 border-primary/50 text-sm font-medium hover:border-primary hover:bg-primary/5 transition-colors"
                >
                  {cert}
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
