"use client";

import { motion } from "framer-motion";
import { Mail, MessageSquare } from "lucide-react";

export default function Footer() {
  const currentYear = new Date().getFullYear();
  const whatsappNumber = "919905757447"; 
  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=Hi%20Asjad,%20I'd%20like%20to%20discuss%20a%20project.`;

  return (
    <footer id="contact" className="relative w-full border-t border-white/10 bg-[#050510] pt-20 pb-10 overflow-hidden">
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-2xl h-[1px] bg-gradient-to-r from-transparent via-[#ff6a00]/50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-12"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass mb-8">
            <span className="relative flex h-3 w-3">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-green-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-3 w-3 bg-green-500"></span>
            </span>
            <span className="text-sm font-medium text-gray-300">Available for work</span>
          </div>
          
          <h2 className="text-4xl md:text-7xl font-black text-white tracking-tighter mb-6">
            Let&apos;s build the <br />
            <span className="text-gradient">future</span> together.
          </h2>
          
          <p className="text-gray-400 max-w-xl mx-auto text-lg">
            Feel free to reach out for collaborations, coffee chats, or anything AI/ML related.
          </p>
        </motion.div>

        <div className="flex flex-wrap justify-center gap-4 mb-16">
          <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 px-6 py-3 rounded-full bg-[#25D366] text-white font-bold hover:scale-105 transition-transform shadow-[0_0_20px_rgba(37,211,102,0.3)]">
            <MessageSquare className="w-5 h-5" /> WhatsApp Me
          </a>
          <a href="mailto:asjad@example.com" className="flex items-center gap-2 px-6 py-3 rounded-full glass text-white font-bold hover:bg-white/10 transition-colors">
            <Mail className="w-5 h-5" /> Email
          </a>
          <a href="https://linkedin.com/in/" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass text-white hover:text-[#0077b5] hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path><rect x="2" y="9" width="4" height="12"></rect><circle cx="4" cy="4" r="2"></circle></svg>
          </a>
          <a href="https://github.com/11mdasjad" target="_blank" rel="noopener noreferrer" className="p-3 rounded-full glass text-white hover:text-gray-400 hover:bg-white/10 transition-colors">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M15 22v-4a4.8 4.8 0 0 0-1-3.03c3.15-.38 6.5-1.4 6.5-7.1a5.2 5.2 0 0 0-1.5-3.8 4.8 4.8 0 0 0-.1-3.8s-1.2-.4-3.9 1.4a13.4 13.4 0 0 0-7 0C5.3 1.6 4.1 2 4.1 2a4.8 4.8 0 0 0-.1 3.8A5.2 5.2 0 0 0 2 9.6c0 5.7 3.3 6.7 6.5 7.1a4.8 4.8 0 0 0-1 3.03V22"></path><path d="M9 20c-5 1.5-5-2.5-7-3"></path></svg>
          </a>
        </div>

        <div className="w-full h-[1px] bg-white/5 mb-8" />
        
        <div className="w-full flex flex-col md:flex-row justify-between items-center text-sm text-gray-500">
          <p>© {currentYear} Md Asjad. All rights reserved.</p>
          <p className="mt-2 md:mt-0">Designed with precision. Built with Next.js.</p>
        </div>
      </div>
    </footer>
  );
}
