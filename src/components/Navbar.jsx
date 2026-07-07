import React, { useState, useEffect } from "react";
import { Menu, X, Terminal, Cpu } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Agent Hub", href: "#hero" },
    { name: "Metrics", href: "#metrics" },
    { name: "Selected Systems", href: "#projects" },
    { name: "Architecture", href: "#architecture" },
    { name: "Timeline", href: "#timeline" },
    { name: "Expertise", href: "#expertise" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <>
      <motion.nav
        initial={{ y: -20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeOut" }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled 
            ? "py-3 bg-[#050505]/75 border-b border-gray-900 backdrop-blur-xl" 
            : "py-5 bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          {/* Logo / Prompt */}
          <a 
            href="#hero" 
            className="flex items-center gap-2.5 font-mono text-sm font-bold tracking-tight text-white group"
          >
            <Terminal className="w-4 h-4 text-purple-500 group-hover:text-cyan-400 transition-colors" />
            <span className="flex items-center">
              <span>abrar</span>
              <span className="text-purple-500 group-hover:text-cyan-400 transition-colors font-extrabold animate-pulse">_</span>
              <span className="text-xs text-gray-500 ml-1.5 font-normal tracking-widest border border-gray-800 px-1.5 py-0.5 rounded uppercase">
                AI
              </span>
            </span>
          </a>

          {/* Centered Desktop Menu */}
          <div className="hidden md:flex items-center gap-1.5 bg-[#0a0a0a]/80 border border-gray-900 rounded-full px-2 py-1.5 backdrop-blur-md">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-[13px] font-medium text-gray-400 hover:text-white px-4 py-1.5 rounded-full transition-colors relative group"
              >
                {link.name}
                <span className="absolute bottom-1 left-4 right-4 h-px bg-gradient-to-r from-purple-500 to-cyan-400 scale-x-0 group-hover:scale-x-100 transition-transform origin-center duration-300" />
              </a>
            ))}
          </div>

          {/* Right Status Indicator & Actions */}
          <div className="hidden md:flex items-center gap-4">
            <div className="flex items-center gap-2 bg-emerald-500/5 border border-emerald-500/20 px-3 py-1.5 rounded-full text-xs text-emerald-400">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span className="font-mono text-[11px] uppercase tracking-wide">
                Agent State: Active
              </span>
            </div>
            <a 
              href="#contact" 
              className="text-xs bg-white text-black hover:bg-gray-200 px-4 py-2 rounded-full font-semibold transition-all shadow-[0_0_15px_rgba(255,255,255,0.05)] hover:shadow-[0_0_20px_rgba(255,255,255,0.15)] hover:scale-105"
            >
              Sync System
            </a>
          </div>

          {/* Mobile Toggle */}
          <div className="flex md:hidden items-center gap-3">
            <div className="flex items-center gap-1.5 bg-emerald-500/5 border border-emerald-500/20 px-2 py-1 rounded-full text-[10px] text-emerald-400">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="font-mono uppercase tracking-wide">Active</span>
            </div>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="p-1.5 text-gray-400 hover:text-white rounded-md border border-gray-900 bg-[#0a0a0a]/50"
            >
              {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </motion.nav>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-x-0 top-[57px] bg-[#050505]/95 border-b border-gray-900 backdrop-blur-2xl z-40 md:hidden py-6"
          >
            <div className="px-6 flex flex-col gap-4">
              {navLinks.map((link) => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
                >
                  {link.name}
                </a>
              ))}
              <a
                href="#contact"
                onClick={() => setIsMobileMenuOpen(false)}
                className="mt-2 text-center text-xs bg-white text-black py-2.5 rounded-full font-semibold"
              >
                Sync System
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
