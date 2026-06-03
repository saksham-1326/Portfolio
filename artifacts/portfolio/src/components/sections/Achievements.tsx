import { motion } from "framer-motion";
import { Trophy, Star, Target, Users, ShieldAlert, Award } from "lucide-react";

export default function Achievements() {
  const achievements = [
    { 
      title: "1st Rank Winner", 
      org: "Smart India Hackathon (SIH) 2024",
      desc: "Secured first place in the national-level software category, solving real-world government-defined challenges.",
      icon: Trophy,
      color: "text-amber-500 bg-amber-50"
    },
    { 
      title: "Visiting Student Programme", 
      org: "IIT Gandhinagar (Semester 3)",
      desc: "Selected to study core computer science subjects under prestigious faculty at IIT Gandhinagar.",
      icon: Star,
      color: "text-indigo-500 bg-indigo-50"
    },
    { 
      title: "Hackathon Finale Runner-up", 
      org: "30-hour Offline Pan-Asia Finale",
      desc: "Competed in high-intensity offline coding hackathons addressing complex software architectures.",
      icon: Target,
      color: "text-rose-500 bg-rose-50"
    },
    { 
      title: "Top 112 Teams", 
      org: "Cardano Hackathon Asia IBW 2025",
      desc: "Developed a Web3 automation platform utilizing AI agents and cryptographically verifiable identities.",
      icon: Award,
      color: "text-blue-500 bg-blue-50"
    },
    { 
      title: "Active Developer & Leader", 
      org: "GLA University & Tech Clubs",
      desc: "Leading collaborative projects, mentorship, and building local developer communities.",
      icon: Users,
      color: "text-emerald-500 bg-emerald-50"
    },
    { 
      title: "Adobe India Hackathon Participant", 
      org: "Adobe India Hackathon 2025",
      desc: "Designed Python-based web solutions with complex backend automation logic.",
      icon: Trophy,
      color: "text-purple-500 bg-purple-50"
    },
  ];

  return (
    <section className="py-32 relative bg-slate-50/50 border-y border-slate-100">
      <div className="container mx-auto px-6 md:px-12 max-w-6xl">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <div className="text-indigo-600 font-mono text-sm tracking-wider uppercase mb-3">Milestones</div>
          <h2 className="text-3xl md:text-4xl font-black tracking-tight text-slate-800">
            Achievements & Hackathons
          </h2>
          <div className="w-24 h-1 bg-gradient-to-r from-indigo-600 to-transparent rounded-full mx-auto mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {achievements.map((item, index) => {
            const ItemIcon = item.icon;
            return (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: index * 0.1 }}
                className="p-6 bg-white border border-slate-100 hover:border-indigo-600/10 shadow-[0_10px_30px_rgba(0,0,0,0.01)] hover:shadow-[0_15px_35px_rgba(99,102,241,0.04)] rounded-3xl transition-all duration-300 flex flex-col gap-4 group"
              >
                <div className={`p-3 rounded-2xl w-fit ${item.color} shadow-sm group-hover:scale-110 transition-transform duration-300`}>
                  <ItemIcon size={20} />
                </div>
                <div className="space-y-2">
                  <h4 className="font-bold text-slate-800 text-lg tracking-tight group-hover:text-indigo-600 transition-colors">
                    {item.title}
                  </h4>
                  <p className="text-xs font-mono text-indigo-600 font-bold bg-indigo-50/50 px-2 py-0.5 rounded-full w-fit">
                    {item.org}
                  </p>
                  <p className="text-sm text-slate-500 leading-relaxed pt-1">
                    {item.desc}
                  </p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
