"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const projects = [
  {
    title: "Stock Price Prediction",
    description: "Built an advanced ML model using Linear Regression to predict stock market trends with high accuracy.",
    metrics: ["RMSE: 1.688", "MSE: 2.849"],
    stack: ["Python", "Pandas", "Scikit-Learn"],
    link: "#",
    color: "from-[#ff6a00]/20 to-transparent",
    glow: "group-hover:shadow-[0_0_40px_rgba(255,106,0,0.2)]",
  },
  {
    title: "Krishi Mitra",
    status: "Ongoing",
    description: "AI-powered e-commerce platform for farmers offering personalized crop recommendations based on soil and weather.",
    metrics: ["Agri-Tech", "AI Diagnostics"],
    stack: ["MERN", "ML Backend", "Python"],
    link: "#",
    color: "from-[#00d4ff]/20 to-transparent",
    glow: "group-hover:shadow-[0_0_40px_rgba(0,212,255,0.2)]",
  },
  {
    title: "Gmail Newsletter → Podcast",
    description: "Automated pipeline converting daily newsletters into personalized audio podcasts, saving 1+ hour daily.",
    metrics: ["Automation", "TTS"],
    stack: ["Gemini Pro", "ElevenLabs", "Python"],
    link: "#",
    color: "from-[#a000ff]/20 to-transparent",
    glow: "group-hover:shadow-[0_0_40px_rgba(160,0,255,0.2)]",
  },
];

export default function ProjectsSection() {
  return (
    <div className="max-w-7xl mx-auto">
      <h2 className="text-4xl md:text-6xl font-bold mb-16 text-white text-center">
        Featured <span className="text-gradient-primary">Projects</span>
      </h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {projects.map((project, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 50 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            className={`glass-card rounded-3xl p-8 flex flex-col h-full relative overflow-hidden group transition-all duration-500 hover:-translate-y-2 ${project.glow} border border-white/5 hover:border-white/20`}
          >
            {/* Background gradient injection */}
            <div className={`absolute top-0 right-0 w-64 h-64 bg-gradient-to-bl ${project.color} rounded-bl-full opacity-50 group-hover:opacity-100 transition-opacity duration-500`} />
            
            <div className="flex justify-between items-start mb-6 relative z-10">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">{project.title}</h3>
                {project.status && (
                  <span className="inline-block px-3 py-1 bg-white/10 text-[#00d4ff] text-xs font-bold rounded-full uppercase tracking-wider mb-4">
                    {project.status}
                  </span>
                )}
              </div>
              <a href={project.link} className="p-3 bg-white/5 rounded-full hover:bg-white/10 transition-colors group-hover:rotate-45 duration-300">
                <ArrowUpRight className="w-5 h-5 text-white" />
              </a>
            </div>
            
            <p className="text-gray-400 mb-8 flex-grow relative z-10 font-light leading-relaxed">
              {project.description}
            </p>
            
            <div className="space-y-4 relative z-10">
              <div className="flex flex-wrap gap-2 mb-4">
                {project.metrics.map((metric, mIdx) => (
                  <span key={mIdx} className="text-xs font-mono text-gray-400 bg-black/40 px-2 py-1 rounded">
                    {metric}
                  </span>
                ))}
              </div>
              
              <div className="w-full h-[1px] bg-white/10" />
              
              <div className="flex flex-wrap gap-2 pt-2">
                {project.stack.map((tech, tIdx) => (
                  <span key={tIdx} className="text-sm font-medium text-white/80">
                    {tech}{tIdx < project.stack.length - 1 && <span className="text-white/30 mx-2">•</span>}
                  </span>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
