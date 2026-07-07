import React, { useState, useEffect } from "react";
import { ArrowUpRight, Brain, Cpu, Database, Layers, ArrowRight } from "lucide-react";
import { GithubIcon } from "./ui/BrandIcons";
import { motion } from "framer-motion";

// Custom Animated Flow Component
function FlowDiagram({ nodes }) {
  const [activeEdge, setActiveEdge] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveEdge((prev) => (prev + 1) % nodes.length);
    }, 1800);
    return () => clearInterval(interval);
  }, [nodes.length]);

  return (
    <div className="flex flex-wrap items-center justify-start gap-2.5 my-6 p-4 bg-[#050505] border border-gray-900 rounded-lg font-mono text-[10px] text-gray-400">
      {nodes.map((node, idx) => {
        const isCurrent = activeEdge === idx;
        const isNext = (activeEdge + 1) % nodes.length === idx;
        return (
          <React.Fragment key={idx}>
            <div 
              className={`px-2.5 py-1.5 rounded border transition-all duration-500 ${
                isCurrent 
                  ? "bg-purple-950/40 border-purple-500 text-purple-300 shadow-[0_0_15px_rgba(147,51,234,0.15)]" 
                  : "bg-[#101010] border-gray-900 text-gray-500"
              }`}
            >
              {node}
            </div>
            {idx < nodes.length - 1 && (
              <div className="relative w-6 flex items-center justify-center">
                <span className="text-gray-800">→</span>
                {isCurrent && (
                  <motion.span 
                    layoutId="pulse-dot"
                    className="absolute h-1.5 w-1.5 rounded-full bg-cyan-400"
                    initial={{ left: 0 }}
                    animate={{ left: "100%" }}
                    transition={{ duration: 1.8, ease: "linear" }}
                  />
                )}
              </div>
            )}
          </React.Fragment>
        );
      })}
    </div>
  );
}

export function FeaturedProjects() {
  const projects = [
    {
      id: "cicd-agent",
      title: "Autonomous CI/CD Remediation Agent",
      subtitle: "LangGraph-driven software test recovery pipeline.",
      stack: ["LangGraph", "FastAPI", "Docker", "OpenAI", "pgvector", "React"],
      flow: ["GH Webhook", "LangGraph", "RSI Indexer", "Vector Search", "OpenAI", "PR Gen", "GitHub PR"],
      metrics: [
        { val: "65%", lbl: "Debugging Reduction" },
        { val: "60-75%", lbl: "CI Failures Fixed" }
      ],
      problem: "Software engineers spend 65% of test-suite debugging time diagnosing transient failures, configuration mismatches, and syntax errors, halting release pipelines.",
      solution: "Engineered an autonomous loop that captures GitHub Action triggers. Indexes workspace symbols (Repository Structure Indexer - RSI), uses semantic search (pgvector) over past successful runs, and executes a LangGraph feedback loop. Re-tests edits in a sandboxed Docker container, then files automated PRs.",
      challenges: "Context constraints and hallucinations when modifying complex multi-file scopes. Resolved by building a hierarchical RSI parser that extracts abstract symbol dependency trees, passing only the affected modules to the LLM context window.",
      editorTitle: "agent_orchestrator.py",
      code: `def run_agent_loop(state: AgentState):
    # Step 1: Query RSI dependency graph
    rsi_context = indexer.get_context(state.target_file)
    
    # Step 2: Retrieve few-shot RAG patches
    similar_fixes = vector_db.query_similar(state.error_message, limit=2)
    
    # Step 3: Prompt LLM in context
    patch = llm.generate_diff(state.error_message, rsi_context, similar_fixes)
    
    # Step 4: Validate in sandbox
    test_result = docker_sandbox.verify_patch(patch)
    if test_result.passed:
        return state.update(patch=patch, status="VERIFIED")
    else:
        return loop_retry(state, test_result.log) # Backpropagate error`,
      github: "https://github.com/A-ES/cicd-remediation-agent",
      live: "#"
    },
    {
      id: "nlp-pipeline",
      title: "NLP Feedback-to-Code Automation Pipeline",
      subtitle: "Semantic feedback ingestion & codebase patch generator.",
      stack: ["JavaScript", "React", "Node.js", "OpenAI", "CLI", "Chrome Extension"],
      flow: ["Browser Ext", "Embedding", "Similarity Search", "Feedback Clustering", "Module Match", "Dev Dashboard"],
      metrics: [
        { val: "40%", lbl: "Manual Code Update Effort Saved" },
        { val: "90%", lbl: "Faster Deployment Cycles" }
      ],
      problem: "Translating qualitative user interface feedback, QA remarks, and bug tickets into codebase edits takes hours of manual file matching and styling updates.",
      solution: "Developed an end-to-end feedback compiler. Includes a browser extension capturing visual screenshots & DOM structures, transforming annotations into embeddings, clustering issues, locating target codebase files, and generating custom styling patches.",
      challenges: "Matching UI components on screen back to React source files in large codebases. Solved by injecting source code annotations (file paths and component names) into the compiled DOM in local builds, allowing the extension to extract targets instantly.",
      editorTitle: "feedback_matcher.js",
      code: `async function findMatchingModule(feedbackText, domData) {
  // Convert visual & text feedback into vector embeddings
  const queryEmbedding = await openai.createEmbedding(feedbackText);
  
  // Similarity match in system map
  const hits = await vectorStore.query(queryEmbedding, 5);
  
  // Cross-reference annotated DOM metadata
  const targetComponent = domData.dataset.componentPath;
  
  // Cluster and draft code edit patch
  const patch = await patchGenerator.draft({
    component: targetComponent,
    semantichits: hits,
    contextLines: 30
  });
  return patch;
}`,
      github: "https://github.com/A-ES/feedback-to-code-pipeline",
      live: "#"
    },
    {
      id: "multi-agent-orchestrator",
      title: "Multi-Agent Orchestration Platform",
      subtitle: "Production infrastructure for autonomous AI workflows.",
      stack: ["LangGraph", "MCP", "PostgreSQL", "ChromaDB", "Redis", "React", "Docker"],
      flow: ["User Request", "Supervisor Agent", "Task Planner", "Specialist Agents", "Tool Registry", "Memory Layer", "Reviewer", "Human Approval", "Final Response"],
      metrics: [
        { val: "95%", lbl: "Task Planning Accuracy" },
        { val: "70%", lbl: "Human Escalations Reduced" },
        { val: "6+", lbl: "Specialist Agents" },
        { val: "100%", lbl: "Persistent Memory" }
      ],
      problem: "Modern LLM applications struggle with long-running, multi-step workflows because a single agent quickly loses context, cannot coordinate specialized tasks, and lacks mechanisms for human oversight when confidence is low.",
      solution: "Designed a production-grade multi-agent orchestration platform where a LangGraph supervisor decomposes complex requests into structured execution plans, delegates work to specialized tool-using agents, retrieves relevant semantic memory, validates outputs through an independent reviewer agent, and escalates sensitive or low-confidence actions to a human approval interface before execution.",
      challenges: "Maintaining consistent shared state across multiple autonomous agents while supporting retries, memory retrieval, reviewer feedback, and human intervention without breaking execution flow. Solved by implementing a hierarchical LangGraph state machine with persistent checkpoints, Redis working memory, ChromaDB semantic memory, conditional routing, replayable execution traces, and configurable escalation policies.",
      editorTitle: "agent_supervisor.py",
      code: `def supervisor_node(state: AgentState):
    # Step 1: Decompose request and generate plan
    plan = planner.generate_plan(state.request)
    
    # Step 2: Query next routing node
    next_agent = router.route(plan, state.history)
    
    # Step 3: Escalate to human gate if confidence is low
    if next_agent == "HUMAN_APPROVAL":
        return Command(
            goto="human_gate", 
            update={"status": "AWAITING_REVIEW"}
        )
        
    # Step 4: Retrieve memory and delegate to specialist
    context = chroma_db.query(state.request, limit=3)
    return Command(
        goto=next_agent, 
        update={"active_task": plan.current_step, "memory": context}
    )`,
      github: "https://github.com/A-ES/multi-agent-orchestration-platform",
      live: "#"
    },
    {
      id: "hybrid-rag-platform",
      title: "Hybrid Retrieval-Augmented Generation Platform",
      subtitle: "Dense + sparse retrieval with verified citations.",
      stack: ["FastAPI", "OpenAI", "ChromaDB", "BM25", "LangChain", "Docker"],
      flow: ["Document Loader", "Chunking", "Embedding", "Vector Store", "BM25", "Hybrid Fusion", "Reranker", "LLM", "Citation Verification", "Grounded Answer"],
      metrics: [
        { val: "98%", lbl: "Citation Accuracy" },
        { val: "96%", lbl: "Faithfulness" },
        { val: "50+ Questions", lbl: "Evaluation Dataset" },
        { val: "<250ms", lbl: "Retrieval Latency" }
      ],
      problem: "Traditional RAG pipelines relying solely on dense vector search often miss exact technical terms, produce hallucinated responses, and provide unreliable citations, making them unsuitable for production knowledge systems.",
      solution: "Engineered a production-grade Retrieval-Augmented Generation pipeline combining dense vector retrieval with sparse BM25 search using Reciprocal Rank Fusion, followed by reranking and post-generation citation verification to deliver grounded answers with measurable confidence and explainable evidence.",
      challenges: "Balancing semantic similarity with exact keyword matching while preventing redundant retrieval and hallucinated citations. Resolved by comparing multiple chunking strategies, implementing hybrid search, reranking the retrieved context, validating citations after generation, and introducing confidence scoring based on retrieval quality and citation coverage.",
      editorTitle: "hybrid_retriever.py",
      code: `def retrieve_grounded_context(query: str):
    # Step 1: Query dense vector store (semantic match)
    dense_results = chroma_db.similarity_search(query, k=5)
    
    # Step 2: Query sparse BM25 index (keyword match)
    sparse_results = bm25_index.search(query, k=5)
    
    # Step 3: Compute Reciprocal Rank Fusion (RRF)
    fused_scores = rrf_fusion(dense_results, sparse_results, alpha=60)
    
    # Step 4: Re-rank fused candidates using Cohere
    ranked_docs = cohere_rerank.rank(query, fused_scores, top_k=3)
    
    # Step 5: Generate answer & run citation verification
    response = llm.generate_response(query, ranked_docs)
    verified = citation_verifier.verify(response, ranked_docs)
    return verified`,
      github: "https://github.com/A-ES/hybrid-rag-platform",
      live: "#"
    }
  ];

  return (
    <section id="projects" className="py-24 bg-[#050505] px-6 relative">
      <div className="max-w-7xl mx-auto">
        
        {/* Header */}
        <div className="flex flex-col items-start text-left mb-20">
          <div className="flex items-center gap-2 border border-purple-500/20 bg-purple-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-purple-300">
              Selected Systems
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Featured AI Implementations
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            Case studies of autonomous architectures built to automate standard developer workflows.
          </p>
        </div>

        {/* Projects Listing */}
        <div className="space-y-32">
          {projects.map((p, idx) => {
            const isEven = idx % 2 === 0;
            return (
              <div 
                key={p.id}
                className={`grid grid-cols-1 lg:grid-cols-12 gap-12 items-center`}
              >
                
                {/* Visual Code Mockup Panel */}
                <div 
                  className={`w-full lg:col-span-6 bg-[#0a0a0a] border border-gray-900 rounded-xl overflow-hidden shadow-2xl relative ${
                    isEven ? "lg:order-1" : "lg:order-2"
                  }`}
                >
                  {/* Editor Frame */}
                  <div className="flex items-center justify-between border-b border-gray-900 px-4 py-3 bg-[#070707]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-red-500/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-yellow-500/40" />
                      <span className="w-2.5 h-2.5 rounded-full bg-green-500/40" />
                    </div>
                    <span className="text-[10px] font-mono text-gray-500">{p.editorTitle}</span>
                    <div className="w-8" />
                  </div>

                  {/* Code block */}
                  <div className="p-5 font-mono text-[11px] text-left leading-relaxed overflow-x-auto h-[280px] bg-black/40">
                    <pre className="text-gray-400 font-mono">
                      <code>{p.code}</code>
                    </pre>
                  </div>
                </div>

                {/* Technical Copywriting content */}
                <div 
                  className={`lg:col-span-6 flex flex-col text-left ${
                    isEven ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-2 leading-tight">
                    {p.title}
                  </h3>
                  <div className="text-purple-400 text-sm font-semibold mb-4 tracking-tight">
                    {p.subtitle}
                  </div>

                  {/* Stack Badges */}
                  <div className="flex flex-wrap gap-2 mb-6">
                    {p.stack.map((s) => (
                      <span 
                        key={s} 
                        className="bg-[#101010] border border-gray-900 text-gray-400 text-[10px] font-mono px-2.5 py-1 rounded"
                      >
                        {s}
                      </span>
                    ))}
                  </div>

                  {/* Flow Diagram */}
                  <FlowDiagram nodes={p.flow} />

                  {/* Details */}
                  <div className="space-y-4 text-sm text-gray-400 leading-relaxed font-normal">
                    <p>
                      <strong className="text-white font-semibold">Problem: </strong> 
                      {p.problem}
                    </p>
                    <p>
                      <strong className="text-white font-semibold">Solution: </strong> 
                      {p.solution}
                    </p>
                    <p>
                      <strong className="text-white font-semibold">Engineering Challenges: </strong> 
                      {p.challenges}
                    </p>
                  </div>

                  {/* Project Metrics badges inside */}
                  <div className="flex flex-wrap items-center gap-x-8 gap-y-4 mt-6 p-4 border border-gray-900 bg-[#0a0a0a]/50 rounded-lg w-full">
                    {p.metrics.map((m, mIdx) => (
                      <div key={mIdx} className="min-w-[120px]">
                        <div className="text-xl font-mono font-bold text-white">{m.val}</div>
                        <div className="text-[10px] font-mono uppercase tracking-wider text-gray-500">{m.lbl}</div>
                      </div>
                    ))}
                  </div>

                  {/* Action triggers */}
                  <div className="flex items-center gap-6 mt-8">
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-white hover:text-purple-400 transition-colors font-medium"
                    >
                      <GithubIcon className="w-4 h-4" />
                      Source Code
                    </a>
                    <a
                      href={p.live}
                      className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors font-medium group"
                    >
                      System Architecture Case Study
                      <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
