"use client";

import { motion } from "framer-motion";
import { BookOpen, GraduationCap, Award, Trophy } from "lucide-react";

export default function ExperienceSection() {
  return (
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
        
        {/* Education & Research */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 glass rounded-xl text-[#00d4ff]">
                <GraduationCap className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white">Education</h3>
            </div>
            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-[#00d4ff]">
              <h4 className="text-xl font-bold text-white">B.Tech CSE (AI & ML)</h4>
              <p className="text-gray-400 mt-1">Sharda University</p>
              <div className="mt-4 px-3 py-1 bg-white/5 inline-block rounded font-mono text-sm text-gray-300">
                2023 – 2027
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 glass rounded-xl text-[#ff6a00]">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white">Research</h3>
            </div>
            <div className="glass-card p-6 rounded-2xl border-l-4 border-l-[#ff6a00]">
              <h4 className="text-xl font-bold text-white">&quot;The Role of AI in Modern Mental Healthcare&quot;</h4>
              <p className="text-gray-400 mt-2 font-light">
                Focus on leveraging <span className="text-white font-medium">NLP</span> and <span className="text-white font-medium">Computer Vision</span> in advanced diagnostics.
              </p>
            </div>
          </motion.div>
        </div>

        {/* Certifications & Achievements */}
        <div className="space-y-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 glass rounded-xl text-yellow-400">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white">Certifications</h3>
            </div>
            <div className="flex flex-col gap-3">
              {[
                "Machine Learning – DeepLearning.AI",
                "AWS Generative AI",
                "AWS Cloud Practitioner",
                "Google Cloud Foundations",
                "Cognizant AI Program",
                "Java Masterclass"
              ].map((cert, idx) => (
                <div key={idx} className="glass px-5 py-4 rounded-xl flex items-center gap-4 hover:border-white/20 transition-all group">
                  <div className="w-2 h-2 rounded-full bg-white/20 group-hover:bg-[#00d4ff] transition-colors" />
                  <span className="text-gray-300 font-medium">{cert}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-8">
              <div className="p-3 glass rounded-xl text-purple-400">
                <Trophy className="w-6 h-6" />
              </div>
              <h3 className="text-3xl font-bold text-white">Achievements</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="glass-card p-5 rounded-2xl flex flex-col justify-center items-center text-center">
                <span className="text-4xl mb-3">🏅</span>
                <span className="text-sm text-gray-300 font-medium">District-level<br/>Kabaddi Player</span>
              </div>
              <div className="glass-card p-5 rounded-2xl flex flex-col justify-center items-center text-center">
                <span className="text-4xl mb-3">💻</span>
                <span className="text-sm text-gray-300 font-medium">Technokrats 4.0<br/>Coding Competition</span>
              </div>
            </div>
          </motion.div>
        </div>

      </div>
    </div>
  );
}
