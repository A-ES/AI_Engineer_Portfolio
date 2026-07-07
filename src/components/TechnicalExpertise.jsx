import React, { useState } from "react";
import { motion } from "framer-motion";

function PipelineNode({ label, isActive }) {
  return (
    <div
      className={`px-3 py-1.5 rounded-md border font-mono text-[10px] tracking-tight transition-all duration-300 ${
        isActive
          ? "bg-purple-950/30 border-purple-500 text-purple-300 shadow-[0_0_12px_rgba(168,85,247,0.15)]"
          : "bg-black border-gray-800 text-gray-500"
      }`}
    >
      {label}
    </div>
  );
}

function PipelineArrow({ isActive }) {
  return (
    <div className="flex items-center justify-center shrink-0 w-4 font-mono text-[9px] select-none">
      <span className={isActive ? "text-cyan-400 font-bold" : "text-gray-800"}>
        →
      </span>
    </div>
  );
}

function CapabilityCard({ title, workflow, description, badges }) {
  const [isHovered, setIsHovered] = useState(false);
  const [activeStep, setActiveStep] = useState(-1);

  // Sequence lighting effect on hover
  React.useEffect(() => {
    let interval;
    if (isHovered) {
      setActiveStep(0);
      interval = setInterval(() => {
        setActiveStep((prev) => (prev + 1) % (workflow.length * 2 - 1));
      }, 350);
    } else {
      setActiveStep(-1);
    }
    return () => clearInterval(interval);
  }, [isHovered, workflow.length]);

  return (
    <motion.div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="bg-[#101010] border border-gray-900 rounded-xl p-8 transition-all duration-300 hover:border-gray-800 flex flex-col justify-between text-left group h-full relative overflow-hidden"
    >
      {/* Decorative vertical light bar on hover */}
      <div 
        className="absolute top-0 left-0 w-px h-full bg-gradient-to-b from-purple-500 via-cyan-400 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" 
      />

      <div>
        {/* Uppercase tracking-wider Title */}
        <h3 className="text-xs font-mono font-bold tracking-[0.15em] text-gray-500 group-hover:text-white uppercase transition-colors mb-6">
          {title}
        </h3>

        {/* Workflow Diagram */}
        <div className="flex flex-wrap items-center gap-1.5 mb-8 p-3 bg-black/40 border border-gray-900/60 rounded-lg min-h-[50px] w-full">
          {workflow.map((step, idx) => {
            const isNodeActive = activeStep === idx * 2;
            const isArrowActive = activeStep === idx * 2 + 1;
            return (
              <React.Fragment key={idx}>
                <PipelineNode label={step} isActive={isNodeActive} />
                {idx < workflow.length - 1 && (
                  <PipelineArrow isActive={isArrowActive} />
                )}
              </React.Fragment>
            );
          })}
        </div>

        {/* Copywriting Details */}
        <p className="text-sm text-gray-400 leading-relaxed font-normal mb-8 max-w-xl">
          {description}
        </p>
      </div>

      <div>
        {/* Thin divider line */}
        <div className="border-t border-gray-900/50 w-full mb-5" />

        {/* Badges container - fades in on hover */}
        <div className="flex flex-wrap gap-2 transition-all duration-300 opacity-60 group-hover:opacity-100">
          {badges.map((b) => (
            <span
              key={b}
              className="font-mono text-[10px] text-gray-600 group-hover:text-purple-400 transition-colors"
            >
              {b}
            </span>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

export function TechnicalExpertise() {
  const capabilities = [
    {
      title: "Autonomous AI Systems",
      workflow: ["Reasoning", "Memory", "Retrieval", "Planning", "Tool Calling"],
      description: "Designing stateful AI agents capable of understanding code repositories, retrieving semantic context, making orchestration decisions, and executing engineering workflows autonomously.",
      badges: ["OpenAI API", "LangGraph", "pgvector", "Few-shot RAG", "FastAPI"]
    },
    {
      title: "Developer Infrastructure",
      workflow: ["Git Push", "GH Actions", "AI Diagnosis", "Sandbox", "PR Merge"],
      description: "Engineering automated pipelines that intercept testing/build failures, spawn remediation runtimes in isolated Docker containers, and generate auto-commits.",
      badges: ["Docker Engine", "GitHub Actions API", "AWS", "Git Webhooks", "Linux Shell"]
    },
    {
      title: "Backend Systems",
      workflow: ["REST APIs", "Logic Layer", "Async Workers", "Database", "Event Streams"],
      description: "Engineering backend systems optimized for long-running agent workflows, high-frequency database indexing, streaming model responses, and reliable task synchronization.",
      badges: ["FastAPI", "Node.js", "Express.js", "Python", "PostgreSQL"]
    }
  ];

  return (
    <section id="expertise" className="py-24 bg-[#050505] px-6 border-b border-gray-900 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
              Capabilities
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Engineering Capabilities
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            I don't just write scripts. I design automated pipelines and stateful orchestrations that execute complex workflows.
          </p>
        </div>

        {/* Capability Cards Grid - 3 Columns */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-stretch">
          {capabilities.map((cap, idx) => (
            <CapabilityCard key={idx} {...cap} />
          ))}
        </div>

      </div>
    </section>
  );
}
