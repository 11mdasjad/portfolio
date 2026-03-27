"use client";

import { motion } from "framer-motion";
import Image from "next/image";

const skills = [
  { category: "Programming", items: ["Python", "Java", "C", "SQL"] },
  { category: "Libraries", items: ["NumPy", "Pandas", "Scikit-Learn", "TensorFlow", "Keras", "Matplotlib"] },
  { category: "Cloud", items: ["AWS", "GCP", "Azure", "AWS SageMaker"] },
  { category: "Tools", items: ["Git", "GitHub"] },
];

export default function AboutSection() {
  return (
    <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16 items-start">
      {/* About Text & Image */}
      <motion.div 
        initial={{ opacity: 0, x: -50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8 }}
        className="lg:w-1/2 flex flex-col"
      >
        <div className="relative w-64 h-64 md:w-80 md:h-80 mb-10 rounded-2xl p-2 glass-card self-center lg:self-start overflow-hidden group">
          <Image 
            src="/profile.jpg" 
            alt="Md Asjad" 
            fill 
            className="rounded-xl object-cover group-hover:scale-105 transition-transform duration-500"
            priority
          />
        </div>

        <p className="text-xl md:text-2xl text-gray-300 leading-relaxed font-light mb-8 text-center lg:text-left">
          Computer Science student at <span className="text-white font-semibold">Sharda University</span> specializing in AI & ML. 
          Skilled in building end-to-end ML pipelines, cloud deployment, and intelligent systems.
        </p>
        <div className="flex flex-wrap gap-4 mt-8">
          <div className="glass px-6 py-4 rounded-2xl flex flex-col">
            <span className="text-4xl font-black text-gradient-primary">2027</span>
            <span className="text-sm text-gray-400 font-medium">Graduation Year</span>
          </div>
          <div className="glass px-6 py-4 rounded-2xl flex flex-col">
            <span className="text-4xl font-black text-gradient-primary">3+</span>
            <span className="text-sm text-gray-400 font-medium">Cloud Platforms</span>
          </div>
        </div>
      </motion.div>

      {/* Skills Grid */}
      <motion.div 
        initial={{ opacity: 0, x: 50 }}
        whileInView={{ opacity: 1, x: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="lg:w-1/2 w-full grid grid-cols-1 md:grid-cols-2 gap-6"
      >
        {skills.map((skillGroup, idx) => (
          <div key={idx} className="glass-card p-6 rounded-2xl group">
            <h3 className="text-xl font-bold text-white mb-4 group-hover:text-[#00d4ff] transition-colors">{skillGroup.category}</h3>
            <div className="flex flex-wrap gap-2">
              {skillGroup.items.map((skill, sIdx) => (
                <span 
                  key={sIdx} 
                  className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-sm text-gray-300 group-hover:border-white/20 transition-all"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}
