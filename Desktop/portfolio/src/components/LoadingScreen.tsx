"use client";

import { motion, AnimatePresence } from "framer-motion";
import { useEffect, useState } from "react";

export default function LoadingScreen() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Artificial 2-second delay to show the cinematic loader
    const timer = setTimeout(() => {
      setLoading(false);
    }, 2000);
    return () => clearTimeout(timer);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(10px)" }}
          transition={{ duration: 1, ease: "easeInOut" }}
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#050510]"
        >
          <div className="relative flex flex-col items-center">
            {/* Core glowing orb */}
            <motion.div
              animate={{
                scale: [1, 1.2, 1],
                opacity: [0.5, 1, 0.5],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                ease: "easeInOut",
              }}
              className="w-16 h-16 rounded-full bg-gradient-to-tr from-[#ff6a00] to-[#00d4ff] blur-xl absolute"
            />
            <div className="w-12 h-12 rounded-full border-2 border-t-[#00d4ff] border-r-[#ff6a00] border-b-transparent border-l-transparent animate-spin relative z-10" />
            
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.5 }}
              className="mt-8 text-sm font-medium tracking-[0.2em] text-gray-400 uppercase"
            >
              Initializing Systems
            </motion.p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
