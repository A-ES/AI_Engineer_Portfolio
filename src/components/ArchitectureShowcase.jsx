import React, { useState } from "react";
import { Cpu, Server, Layout, Database, Shield, FileText, Code2, Play, GitBranch, ArrowRight, Layers, Brain } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function ArchitectureShowcase() {
  const nodes = [
    {
      id: "client",
      name: "Client Interface",
      type: "interface",
      icon: <Layout className="w-5 h-5" />,
      gridArea: "row-start-1 col-start-1 lg:row-start-1 lg:col-start-1",
      connections: ["api"],
      description: "Frontend dashboards and browser extensions capturing developer feedback and repository logs.",
      tech: "React, Chrome Extensions API, Tailwind",
      challenges: "DOM mutations, rate limiting, visual coordinate matching for Visual CSS feedback mapping.",
      solutions: "Compile-time data attribute binding (source code annotations injected in local development DOM trees)."
    },
    {
      id: "api",
      name: "API Gateway Layer",
      type: "network",
      icon: <Server className="w-5 h-5" />,
      gridArea: "row-start-1 col-start-2 lg:row-start-1 lg:col-start-2",
      connections: ["client", "router"],
      description: "Ingestion and validation gateway routing webhooks and API payloads into the background queue.",
      tech: "FastAPI, Pydantic, Node.js, SSE",
      challenges: "Concurrent webhook spikes from GitHub triggers leading to request dropouts.",
      solutions: "Asynchronous task queue pairing with Redis message brokers for reliable execution buffers."
    },
    {
      id: "router",
      name: "Agent Orchestrator",
      type: "orchestrator",
      icon: <Cpu className="w-5 h-5" />,
      gridArea: "row-start-2 col-start-2 lg:row-start-2 lg:col-start-2",
      connections: ["api", "rsi", "rag", "llm", "sandbox"],
      description: "LangGraph-based state machine governing agent state transitions, looping logic, and self-remediation branches.",
      tech: "LangGraph, Python State Machines",
      challenges: "Handling complex loops (infinite correction cycles) where the model keeps repeating invalid corrections.",
      solutions: "Configuring a maximum recursion ceiling (default 8 loops) combined with historical prompt backpropagation."
    },
    {
      id: "rsi",
      name: "Repository Structure Index",
      type: "parser",
      icon: <FileText className="w-5 h-5" />,
      gridArea: "row-start-2 col-start-1 lg:row-start-2 lg:col-start-1",
      connections: ["router", "vectordb"],
      description: "Extracts local file trees, function dependencies, import paths, and class definitions to map project dependencies.",
      tech: "AST Parsers, Python (jedi, libcst)",
      challenges: "Massive codebases exceeding LLM context windows when full files are injected.",
      solutions: "Generating hierarchical indexes parsing symbols and imports, sending only relevant module files to LLM inputs."
    },
    {
      id: "vectordb",
      name: "Vector Database",
      type: "storage",
      icon: <Database className="w-5 h-5" />,
      gridArea: "row-start-3 col-start-1 lg:row-start-3 lg:col-start-1",
      connections: ["rsi", "rag"],
      description: "Persistent storage of system code context, historical remediations, and vector-embedded documentation.",
      tech: "PostgreSQL, pgvector, OpenAI Embeddings",
      challenges: "Cosine similarity searches returning stale code patterns or outdated package instructions.",
      solutions: "Adding episodic metadata filtering (recency decay, rating criteria) to retrieve verified fixes first."
    },
    {
      id: "rag",
      name: "Few-Shot RAG Core",
      type: "orchestrator",
      icon: <Layers className="w-5 h-5" />,
      gridArea: "row-start-3 col-start-2 lg:row-start-3 lg:col-start-2",
      connections: ["vectordb", "router", "llm"],
      description: "Compiles contextual prompts containing indexed repository snippets and few-shot examples of prior code repairs.",
      tech: "LangChain, In-Context Templates",
      challenges: "Retrieval noise injecting unrelated files and causing LLM context dilution.",
      solutions: "Applying threshold pruning (strict score filter at 0.84) and reranking retrievals using cross-encoders."
    },
    {
      id: "llm",
      name: "Cognitive Engine (LLM)",
      type: "cognitive",
      icon: <Brain className="w-5 h-5" />,
      gridArea: "row-start-2 col-start-3 lg:row-start-2 lg:col-start-3",
      connections: ["router", "rag"],
      description: "Reasoning core processing context logs, diagnosing runtime failures, and outputting code edits in structural JSON.",
      tech: "OpenAI GPT-4o / Claude 3.5 Sonnet",
      challenges: "Unstructured syntax output (markdown formatting) breaking downstream diff applications.",
      solutions: "Enforcing Pydantic schemas using structured output APIs (JSON mode) to restrict LLM responses."
    },
    {
      id: "sandbox",
      name: "Docker Test Sandbox",
      type: "security",
      icon: <Shield className="w-5 h-5" />,
      gridArea: "row-start-3 col-start-3 lg:row-start-3 lg:col-start-3",
      connections: ["router"],
      description: "Isolated container sandbox pulling target source code, running build tests, and capturing CLI outputs.",
      tech: "Docker Engine API, Linux Kernels",
      challenges: "Security vulnerabilities related to running unverified generated code scripts in local runtimes.",
      solutions: "Strict read-only bind mounts, execution timeouts (30s limits), and zero internet routing on test containers."
    }
  ];

  const [selectedNodeId, setSelectedNodeId] = useState("router");
  const selectedNode = nodes.find((n) => n.id === selectedNodeId);

  // Connection mapping utility for SVG lines
  // Returns coordinates for a grid layout inside our wrapper
  const getCoordinates = (nodeId) => {
    const coords = {
      client: { x: 10, y: 15 },
      api: { x: 50, y: 15 },
      router: { x: 50, y: 50 },
      rsi: { x: 10, y: 50 },
      vectordb: { x: 10, y: 85 },
      rag: { x: 50, y: 85 },
      llm: { x: 90, y: 50 },
      sandbox: { x: 90, y: 85 },
    };
    return coords[nodeId] || { x: 50, y: 50 };
  };

  return (
    <section id="architecture" className="py-24 bg-[#050505] px-6 border-b border-gray-900 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Section Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 border border-cyan-500/20 bg-cyan-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-cyan-300">
              Interactive System Design
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Agentic Systems Architecture
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            Click on any architectural node to inspect its tech profile, engineering bottlenecks, and production safeguards.
          </p>
        </div>

        {/* Workbench Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left: SVG Diagram Container */}
          <div className="lg:col-span-8 bg-[#0a0a0a] border border-gray-900 rounded-xl p-8 aspect-square sm:aspect-[16/10] lg:aspect-auto lg:h-[460px] relative overflow-hidden flex items-center justify-center select-none">
            
            {/* SVG Connections Overlay */}
            <svg className="absolute inset-0 w-full h-full pointer-events-none z-0">
              {nodes.map((n) => 
                n.connections.map((targetId) => {
                  // Only draw one line per pair (avoid duplicates)
                  if (nodes.indexOf(n) > nodes.findIndex(node => node.id === targetId)) return null;
                  
                  const from = getCoordinates(n.id);
                  const to = getCoordinates(targetId);
                  
                  const isNodeSelected = selectedNodeId === n.id || selectedNodeId === targetId;
                  
                  return (
                    <g key={`${n.id}-${targetId}`}>
                      {/* Base connection line */}
                      <line
                        x1={`${from.x}%`}
                        y1={`${from.y}%`}
                        x2={`${to.x}%`}
                        y2={`${to.y}%`}
                        stroke={isNodeSelected ? "rgba(147, 51, 234, 0.4)" : "rgba(255, 255, 255, 0.03)"}
                        strokeWidth={isNodeSelected ? 2 : 1}
                        strokeDasharray={isNodeSelected ? "4 4" : "none"}
                        className="transition-all duration-300"
                      />
                      {/* Active signal pulses traveling along paths */}
                      {isNodeSelected && (
                        <circle r="2.5" fill="#22d3ee">
                          <animateMotion
                            dur="4s"
                            repeatCount="indefinite"
                            path={`M ${from.x * 6} ${from.y * 4} L ${to.x * 6} ${to.y * 4}`}
                          />
                        </circle>
                      )}
                    </g>
                  );
                })
              )}
            </svg>

            {/* Nodes Coordinates Over Grid wrapper */}
            <div className="grid grid-cols-3 grid-rows-3 w-full h-full relative z-10 gap-6">
              {nodes.map((node) => {
                const isSelected = selectedNodeId === node.id;
                return (
                  <button
                    key={node.id}
                    onClick={() => setSelectedNodeId(node.id)}
                    className={`${node.gridArea} self-center justify-self-center z-10 flex flex-col items-center justify-center p-3 rounded-lg border w-[110px] sm:w-[130px] transition-all hover:scale-[1.03] ${
                      isSelected
                        ? "bg-purple-950/20 border-purple-500 text-purple-300 shadow-[0_0_20px_rgba(147,51,234,0.2)]"
                        : "bg-[#101010]/80 border-gray-900 text-gray-400 hover:border-gray-800"
                    }`}
                  >
                    <div className={`p-2 rounded-md mb-2 ${
                      isSelected ? "bg-purple-500/20 text-purple-300" : "bg-[#050505] text-gray-500"
                    }`}>
                      {node.icon}
                    </div>
                    <span className="text-[10px] font-mono font-bold tracking-tight text-center">
                      {node.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Technical Inspector Panel */}
          <div className="lg:col-span-4 h-full">
            <AnimatePresence mode="wait">
              <motion.div
                key={selectedNodeId}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
                className="bg-[#0a0a0a] border border-gray-900 rounded-xl p-6 h-full flex flex-col justify-between text-left min-h-[460px] lg:h-[460px] relative overflow-hidden"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center gap-3 border-b border-gray-900 pb-4 mb-4">
                    <div className="p-2.5 rounded-lg bg-purple-500/10 text-purple-400">
                      {selectedNode.icon}
                    </div>
                    <div>
                      <h4 className="text-white font-extrabold text-lg">{selectedNode.name}</h4>
                      <span className="font-mono text-[9px] uppercase tracking-widest text-gray-500">
                        Class: {selectedNode.type}
                      </span>
                    </div>
                  </div>

                  {/* Body Specs */}
                  <div className="space-y-4 text-xs">
                    <div>
                      <div className="text-gray-500 font-mono mb-1">ROLE</div>
                      <p className="text-gray-300 leading-relaxed font-normal">{selectedNode.description}</p>
                    </div>
                    <div>
                      <div className="text-gray-500 font-mono mb-1">TECH STACK</div>
                      <p className="text-cyan-400 font-mono font-bold">{selectedNode.tech}</p>
                    </div>
                    <div>
                      <div className="text-red-400/80 font-mono mb-1">ENGINEERING CHALLENGES</div>
                      <p className="text-gray-400 leading-relaxed font-normal">{selectedNode.challenges}</p>
                    </div>
                    <div>
                      <div className="text-emerald-400/80 font-mono mb-1">PRODUCTION RESOLUTIONS</div>
                      <p className="text-gray-400 leading-relaxed font-normal">{selectedNode.solutions}</p>
                    </div>
                  </div>
                </div>

                <div className="pt-4 mt-4 border-t border-gray-900 flex items-center justify-between">
                  <span className="text-[10px] font-mono text-purple-400/80">STATE_MUTABLE: FALSE</span>
                  <a
                    href="#contact"
                    className="inline-flex items-center gap-1 text-[11px] font-bold text-white hover:text-purple-400 transition-colors group"
                  >
                    Sync component
                    <ArrowRight className="w-3 h-3 group-hover:translate-x-0.5 transition-transform" />
                  </a>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

        </div>

      </div>
    </section>
  );
}
