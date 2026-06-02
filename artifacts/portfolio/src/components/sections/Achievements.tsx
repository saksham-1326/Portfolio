import { motion } from "framer-motion";

export default function Achievements() {
  const achievements = [
    { title: "1st Rank", org: "Smart India Hackathon (SIH)" },
    { title: "Semester 3 under Visiting Student Programme", org: "IIT Gandhinagar" },
    { title: "Selected for 30-hour offline finale (pan-Asia)", org: "Hackathon Finale" },
    { title: "Top 112 Teams", org: "Cardano Hackathon Asia IBW Edition 2025" },
    { title: "Participant", org: "Adobe India Hackathon 2025" },
    { title: "Developed Web3 automation", org: "AI agents + verifiable identities" },
  ];

  return (
    <section className="py-24 relative bg-card/30">
      <div className="container mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Achievements & Hackathons</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-transparent rounded-full mx-auto" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: index * 0.1 }}
              className="p-6 glass-card rounded-lg border-l-4 border-l-secondary"
            >
              <h4 className="font-bold text-lg mb-2">{item.title}</h4>
              <p className="text-sm text-foreground/60 font-mono">{item.org}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
