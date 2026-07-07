import React, { useEffect, useRef, useState } from "react";
import { motion, useInView, useMotionValue, useTransform, animate } from "framer-motion";

function Counter({ value, suffix = "", prefix = "", duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [displayValue, setDisplayValue] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controls = animate(0, value, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (latest) => {
          setDisplayValue(Math.floor(latest));
        },
      });
      return () => controls.stop();
    }
  }, [isInView, value, duration]);

  return (
    <span ref={ref} className="font-mono">
      {prefix}
      {displayValue}
      {suffix}
    </span>
  );
}

function RangeCounter({ startVal, endVal, suffix = "%", duration = 2 }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 0.5 });
  const [valA, setValA] = useState(0);
  const [valB, setValB] = useState(0);

  useEffect(() => {
    if (isInView) {
      const controlsA = animate(0, startVal, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (latest) => setValA(Math.floor(latest)),
      });
      const controlsB = animate(0, endVal, {
        duration: duration,
        ease: "easeOut",
        onUpdate: (latest) => setValB(Math.floor(latest)),
      });
      return () => {
        controlsA.stop();
        controlsB.stop();
      };
    }
  }, [isInView, startVal, endVal, duration]);

  return (
    <span ref={ref} className="font-mono">
      {valA}–{valB}
      {suffix}
    </span>
  );
}

export function ImpactNumbers() {
  const metrics = [
    {
      element: <Counter value={65} suffix="%" />,
      label: "Debugging Time reduction",
      sub: "Achieved via automatic agent issue ingestion and workspace indexing.",
    },
    {
      element: <RangeCounter startVal={60} endVal={75} />,
      label: "CI Failures resolved",
      sub: "Autonomously analyzed, tested, and resolved with verified PR submissions.",
    },
    {
      element: <Counter value={300} suffix="+" />,
      label: "LeetCode solved",
      sub: "Highly refined algorithms capability (Highest rating: 1564).",
    },
    {
      element: <Counter value={12} suffix="+" />,
      label: "Websites Delivered",
      sub: "High-performance full stack and landing page architectures.",
    },
    {
      element: <Counter value={2} />,
      label: "Software Internships",
      sub: "Practical codebase experience in systems, full stack API layers, and data models.",
    },
  ];

  return (
    <section id="metrics" className="py-24 bg-[#050505] border-y border-gray-900 px-6 relative">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex flex-col items-start text-left mb-16">
          <div className="flex items-center gap-2 border border-blue-500/20 bg-blue-950/20 px-3 py-1 rounded-full mb-4">
            <span className="h-1.5 w-1.5 rounded-full bg-blue-400 animate-pulse" />
            <span className="font-mono text-[9px] uppercase tracking-wider text-blue-300">
              Operational Metrics
            </span>
          </div>
          <h2 className="text-3xl sm:text-5xl font-extrabold tracking-tight text-white mb-4">
            Quantifiable Systems Impact
          </h2>
          <p className="text-gray-400 max-w-xl text-sm leading-relaxed">
            I measure the success of engineering implementations in developer hours saved, 
            uptime improvements, and automation rates.
          </p>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6">
          {metrics.map((m, index) => (
            <motion.div
              key={index}
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: "easeOut" }}
              className="bg-[#101010] border border-gray-900 p-6 rounded-xl hover:border-gray-800 transition-colors flex flex-col text-left group"
            >
              <div className="text-4xl md:text-5xl font-extrabold tracking-tight text-white mb-3 group-hover:text-purple-400 transition-colors">
                {m.element}
              </div>
              <div className="font-semibold text-xs text-white uppercase tracking-wider mb-2 font-mono">
                {m.label}
              </div>
              <div className="text-xs text-gray-500 leading-relaxed font-normal">
                {m.sub}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
