import React from "react";
import { NeuralNetworkBG } from "./components/NeuralNetworkBG";
import { Navbar } from "./components/Navbar";
import { Hero } from "./components/Hero";
import { ImpactNumbers } from "./components/ImpactNumbers";
import { FeaturedProjects } from "./components/FeaturedProjects";
import { ArchitectureShowcase } from "./components/ArchitectureShowcase";
import { ExperienceTimeline } from "./components/ExperienceTimeline";
import { TechnicalExpertise } from "./components/TechnicalExpertise";
import { GitHubDashboard } from "./components/GitHubDashboard";
import { Achievements } from "./components/Achievements";
import { ContactSection } from "./components/Contact";
import { Footer } from "./components/Footer";

function App() {
  return (
    <main className="bg-[#050505] relative min-h-screen w-full overflow-x-hidden text-white font-sans selection:bg-purple-500/30 selection:text-white">
      {/* Global Interactive Canvas Particle Network Background */}
      <NeuralNetworkBG />

      {/* Glassmorphic Navigation Bar */}
      <Navbar />

      {/* REDESIGNED LAYOUT SECTIONS */}
      
      {/* Section 1: Hero and Typewriter Console */}
      <Hero />

      {/* Section 2: Quantifiable Impact Counter Metrics */}
      <ImpactNumbers />

      {/* Section 3: Alternating Case-Study Project Showcase */}
      <FeaturedProjects />

      {/* Section 4: System Design Agentic Architecture Workbench */}
      <ArchitectureShowcase />

      {/* Section 5: Experience Milestones Timeline */}
      <ExperienceTimeline />

      {/* Section 6: Categorized Technical Expertise Badges */}
      <TechnicalExpertise />

      {/* Section 7: Live/Mock Git Stats telemetry board */}
      <GitHubDashboard />

      {/* Section 8: LeetCode rating & hackathon awards */}
      <Achievements />

      {/* Section 9: direct email links & console-styled forms */}
      <ContactSection />

      {/* Footer copyright */}
      <Footer />
    </main>
  );
}

export default App;