"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { useState, useEffect } from "react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Skills", href: "#skills" },
    { name: "Projects", href: "#projects" },
    { name: "Experience", href: "#experience" },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        scrolled ? "py-4 glass shadow-lg" : "py-6 bg-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold tracking-tighter">
          <span className="text-white">MD </span>
          <span className="text-gradient-primary">ASJAD</span>
        </Link>
        
        <div className="hidden md:flex gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm font-medium text-gray-400 hover:text-white transition-colors"
            >
              {link.name}
            </Link>
          ))}
        </div>

        <Link
          href="#contact"
          className="px-5 py-2 rounded-full text-sm font-medium border border-white/10 hover:border-[#ff6a00]/50 hover:glow-primary transition-all duration-300 relative group overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#ff6a00] to-[#00d4ff] opacity-0 group-hover:opacity-20 transition-opacity duration-300" />
          <span className="relative z-10 text-white">Let&apos;s Talk</span>
        </Link>
      </div>
    </motion.nav>
  );
}
