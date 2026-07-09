import React, { Suspense } from "react";
import { ArrowRight, Download, ChevronRight, Play } from "lucide-react";
import { motion } from "framer-motion";
import RotatingText from "./ui/RotatingText";
import { GlobePlaceholder } from "./StarlinkGlobe";

const StarlinkGlobe = React.lazy(() => import("./StarlinkGlobe"));

export function Hero() {

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 25, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] }
    }
  };

  return (
    <section 
      id="hero" 
      className="min-h-screen relative w-full flex items-center justify-center pt-24 pb-12 overflow-hidden px-6"
    >
      {/* Subtle background radial mask to preserve canvas visibility but add deep vignetting */}
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-[#050505]/40 to-[#050505] pointer-events-none" />

      <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8 items-center relative z-10">
        
        {/* Left: Copywrite Content */}
        <motion.div 
          className="order-2 md:order-1 md:col-span-7 lg:col-span-7 flex flex-col text-left"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {/* Badge */}
          <motion.div 
            variants={itemVariants}
            className="inline-flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3.5 py-1.5 rounded-full mb-6 w-fit backdrop-blur-md"
          >
            <span className="inline-block w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[10px] uppercase tracking-widest text-purple-300 font-bold">
              SYS_STATE: AUTONOMOUS_ORCHESTRATION_ENABLED
            </span>
          </motion.div>

          {/* Headline */}
          <motion.h1 
            variants={itemVariants}
            className="text-4xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-6 text-white flex flex-col items-start gap-1"
          >
            <span>AI Engineer</span>
            <span className="text-xl sm:text-2xl md:text-3xl font-mono text-gray-500 uppercase tracking-widest mt-2">
              Building
            </span>
            <div className="h-[36px] sm:h-[44px] md:h-[56px] lg:h-[72px] xl:h-[84px] w-full flex items-center mt-1 overflow-hidden flex-nowrap">
              <RotatingText
                texts={[
                  "Agents",
                  "AI Infrastructure",
                  "Reasoning Engines",
                  "Developer Tools",
                  "Autonomous Agents",
                  "CI/CD Intelligence",
                  "Workflow Engines",
                  "Agentic Platforms",
                  "Production RAG",
                  "Vector Search",
                  "Semantic Memory",
                  "Developer Copilots",
                  "LLM Applications",
                  "Task Automation",
                  "Tool Calling",
                  "Multi-Agent Loops",
                  "Episodic Memory",
                  "AI Workflows"
                ]}
                mainClassName="text-purple-400 text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-extrabold tracking-tight uppercase select-none"
                staggerFrom="center"
                staggerDuration={0.025}
                rotationInterval={3000}
                initial={{ y: "100%", opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: "-120%", opacity: 0 }}
                transition={{ type: "spring", stiffness: 400, damping: 30 }}
              />
              <span className="inline-block w-[3px] h-[0.75em] bg-purple-400 animate-pulse ml-2 self-center shrink-0" />
            </div>
          </motion.h1>

          {/* Subheadline */}
          <motion.p 
            variants={itemVariants}
            className="text-gray-400 text-base sm:text-lg md:text-xl max-w-2xl leading-relaxed mb-10 font-normal"
          >
            I engineer production-ready AI systems that combine LLM reasoning, 
            semantic retrieval, long-term memory, and workflow orchestration to automate 
            complex engineering tasks.
          </motion.p>

          {/* Action buttons */}
          <motion.div 
            variants={itemVariants}
            className="flex flex-wrap gap-4 items-center"
          >
            {/* CTA 1: View projects */}
            <a
              href="#projects"
              className="group relative inline-flex h-12 items-center justify-center overflow-hidden rounded-full bg-gradient-to-r from-purple-600 to-blue-600 px-6 font-semibold text-white shadow-[0_0_20px_rgba(147,51,234,0.3)] transition-all hover:shadow-[0_0_35px_rgba(147,51,234,0.5)] hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>View Projects</span>
              <ArrowRight className="w-4 h-4 ml-2 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* CTA 2: Download Resume */}
            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="group inline-flex h-12 items-center justify-center rounded-full border border-gray-800 bg-[#0a0a0a]/50 hover:bg-[#101010] hover:border-gray-700 px-6 text-sm font-semibold text-gray-300 hover:text-white transition-all duration-200 active:scale-[0.98]"
            >
              <Download className="w-4 h-4 mr-2 group-hover:-translate-y-0.5 group-hover:translate-y-0 transition-transform duration-200" />
              Download Resume
            </a>

            {/* CTA 3: Contact */}
            <a
              href="#contact"
              className="inline-flex h-12 items-center justify-center rounded-full px-5 text-sm font-semibold text-gray-400 hover:text-white transition-colors"
            >
              Contact Me
            </a>
          </motion.div>
        </motion.div>

        {/* Right: Interactive 3D Starlink Globe */}
        <motion.div 
          className="order-1 md:order-2 md:col-span-5 lg:col-span-5 w-full h-[320px] sm:h-[400px] md:h-[450px] lg:h-[550px] max-w-lg lg:max-w-none mx-auto relative overflow-visible md:-mt-8 lg:-mt-16 flex items-center justify-center"
          initial={{ opacity: 0, scale: 0.9, y: 15 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <Suspense fallback={<GlobePlaceholder />}>
            <StarlinkGlobe />
          </Suspense>
        </motion.div>

      </div>
    </section>
  );
}
