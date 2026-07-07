import React from "react";
import { Trophy, Code2, Award, Zap, BarChart2 } from "lucide-react";
import { motion } from "framer-motion";

export function Achievements() {
  const achievements = [
    {
      title: "300+ LeetCode Solved",
      subtitle: "Competitive Algorithmic Practice",
      icon: <Code2 className="w-5 h-5 text-purple-400" />,
      desc: "Solved 300+ algorithmic structures. Peak rating of 1564 on LeetCode. Strong focus on Graph theory, Trees, Hash indexes, and dynamic programming.",
      badge: "Rating: 1564"
    },
    {
      title: "Multiple Hackathon Wins",
      subtitle: "Agentic Systems Pioneer",
      icon: <Trophy className="w-5 h-5 text-yellow-500" />,
      desc: "Won multiple local hackathons by engineering fully functional, sandboxed agent loops, Visual DOM feedback clusters, and real-time OpenAI model completions.",
      badge: "Best AI Integration"
    },
    {
      title: "Top 6 in GDG Hackathon",
      subtitle: "Google Developer Groups Chapter",
      icon: <Award className="w-5 h-5 text-cyan-400" />,
      desc: "Built a collaborative browser-extension code workspace featuring automatic lint reviews and git diff automation, outperforming 80+ competing developers.",
      badge: "Grand Finalist"
    }
  ];

  return (
    <section id="achievements" className="py-24 bg-[#050505] px-6 border-b border-gray-900 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
              Verified Records
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Engineering Milestones
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            Algorithmic capabilities and project outcomes demonstrated in hackathons and coding environments.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {achievements.map((ach, idx) => (
            <motion.div
              key={idx}
              initial={{ y: 15, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: idx * 0.1 }}
              className="bg-[#101010] border border-gray-900 rounded-xl p-6 hover:border-gray-800 transition-colors flex flex-col justify-between text-left group"
            >
              <div>
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="p-2.5 rounded-lg bg-black/40 border border-gray-950 text-gray-400 group-hover:text-white transition-colors">
                    {ach.icon}
                  </div>
                  <span className="text-[10px] font-mono text-purple-400 bg-purple-950/20 border border-purple-900/50 px-2 py-0.5 rounded-full font-semibold">
                    {ach.badge}
                  </span>
                </div>

                {/* Content */}
                <h3 className="text-lg font-extrabold text-white group-hover:text-purple-400 transition-colors mb-1">
                  {ach.title}
                </h3>
                <div className="text-xs font-semibold text-gray-500 mb-4 tracking-tight">
                  {ach.subtitle}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed font-normal">
                  {ach.desc}
                </p>
              </div>

              {/* Decorative base grid */}
              <div className="border-t border-gray-900/60 pt-4 mt-6 flex items-center justify-between text-[9px] font-mono text-gray-600">
                <span>VERIFICATION: SIGNED</span>
                <Zap className="w-3.5 h-3.5 opacity-45 group-hover:opacity-100 transition-opacity" />
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
