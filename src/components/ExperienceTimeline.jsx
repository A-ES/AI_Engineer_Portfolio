import React from "react";
import { Briefcase, Users, Code, Calendar, Award } from "lucide-react";
import { motion } from "framer-motion";

export function ExperienceTimeline() {
  const experiences = [
    {
      role: "Technical Lead",
      company: "Google Developer Groups (GDG)",
      location: "Presidency University",
      dates: "Oct 2023 — Present",
      icon: <Users className="w-5 h-5 text-purple-400" />,
      bullets: [
        "Orchestrated 5+ developer workshops and hackathons across Web, Cloud, and AI/ML tracks for a chapter of 20+ core developers.",
        "Mentored student developers on building their first LLM agent architectures and vector database connections.",
        "Pioneered community projects incorporating few-shot prompts and semantic web indexes."
      ],
      tech: ["LangChain", "Python", "Git", "AI Systems", "Cloud Pipelines"]
    },
    {
      role: "Software Development Intern",
      company: "Pinnacle Labs",
      location: "Bangalore, India",
      dates: "May 2025 — Jul 2025",
      icon: <Code className="w-5 h-5 text-blue-400" />,
      bullets: [
        "Accelerated feature delivery by 25% by architecting high-efficiency RESTful API modules and integrating them with the React client.",
        "Implemented database indexes for pgvector tables, lowering semantic search retrieval latency.",
        "Collaborated on containerizing local workspace environments using Docker, ensuring consistent cross-platform runs."
      ],
      tech: ["React.js", "Node.js", "Python", "pgvector", "PostgreSQL", "Docker"]
    },
    {
      role: "Web Development Intern",
      company: "MaVionix",
      location: "Bangalore, India",
      dates: "Jun 2024 — Aug 2024",
      icon: <Briefcase className="w-5 h-5 text-cyan-400" />,
      bullets: [
        "Redesigned core business analytics dashboards to streamline KPI monitoring and visual data sorting.",
        "Improved Lighthouse metrics by 20 points across core sites by implementing lazy loading, asset compression, and code splitting.",
        "Collaborated with UX teams to translate wireframe specs into performant Tailwind-tailored pages."
      ],
      tech: ["JavaScript", "React.js", "Tailwind CSS", "Vite", "REST APIs"]
    }
  ];

  return (
    <section id="timeline" className="py-24 bg-[#050505] px-6 border-b border-gray-900 relative">
      <div className="max-w-5xl mx-auto">

        {/* Header */}
        <div className="flex flex-col items-start text-left mb-20">
          <div className="flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
              Work History
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Engineering Timeline
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            A progression of practical software roles focusing on community leadership, web performance, and systems engineering.
          </p>
        </div>

        {/* Timeline body */}
        <div className="relative border-l border-gray-900 ml-4 md:ml-32 space-y-12">
          {experiences.map((exp, idx) => (
            <div key={idx} className="relative pl-8 md:pl-12 group text-left">

              {/* Floating Timeline Icon Node */}
              <div className="absolute -left-[16px] top-1.5 w-8 h-8 rounded-full bg-[#101010] border border-gray-800 flex items-center justify-center group-hover:border-purple-500 group-hover:shadow-[0_0_15px_rgba(147,51,234,0.3)] transition-all duration-300 z-10">
                {exp.icon}
              </div>

              {/* Side Date marker for widescreen layout */}
              <div className="hidden md:block absolute -left-[180px] top-2.5 w-[140px] text-right font-mono text-xs text-gray-500">
                <span className="flex items-center justify-end gap-1.5">
                  <Calendar className="w-3.5 h-3.5 shrink-0" />
                  {exp.dates}
                </span>
              </div>

              {/* Card Container */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                whileInView={{ y: 0, opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6 }}
                className="bg-[#101010] border border-gray-900 rounded-xl p-6 hover:border-gray-800 transition-colors"
              >
                {/* Header info */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 border-b border-gray-900 pb-4">
                  <div>
                    <h3 className="text-xl font-extrabold text-white group-hover:text-purple-400 transition-colors">
                      {exp.role}
                    </h3>
                    <div className="text-sm font-semibold text-gray-400 mt-0.5">
                      {exp.company}
                    </div>
                  </div>
                  <div className="flex flex-col items-start sm:items-end gap-1">
                    <span className="text-xs font-mono text-gray-500 md:hidden">
                      {exp.dates}
                    </span>
                    <span className="text-[11px] font-mono text-gray-600 bg-black/40 border border-gray-950 px-2 py-0.5 rounded">
                      {exp.location}
                    </span>
                  </div>
                </div>

                {/* Bullets */}
                <ul className="space-y-3 mb-6 text-sm text-gray-400 font-normal leading-relaxed">
                  {exp.bullets.map((bullet, bIdx) => (
                    <li key={bIdx} className="flex gap-2 items-start">
                      <span className="text-purple-500 font-bold mt-0.5">•</span>
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>

                {/* Tech Tags */}
                <div className="flex flex-wrap gap-2">
                  {exp.tech.map((t) => (
                    <span
                      key={t}
                      className="bg-[#050505] border border-gray-900 text-gray-500 text-[10px] font-mono px-2 py-0.5 rounded"
                    >
                      {t}
                    </span>
                  ))}
                </div>
              </motion.div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
