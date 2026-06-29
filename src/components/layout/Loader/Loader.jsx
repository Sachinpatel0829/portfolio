import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const Loader = ({ onComplete }) => {
  const [counter, setCounter] = useState(0);

  useEffect(() => {
    if (counter < 100) {
      const duration = 1200; // Total loader duration in ms
      const intervalTime = Math.max(10, duration / 100);
      const timer = setInterval(() => {
        setCounter((prev) => {
          if (prev >= 100) {
            clearInterval(timer);
            return 100;
          }
          return prev + 1;
        });
      }, intervalTime);

      return () => clearInterval(timer);
    } else {
      const delayTimer = setTimeout(() => {
        if (onComplete) onComplete();
      }, 500);
      return () => clearTimeout(delayTimer);
    }
  }, [counter, onComplete]);

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 1 }}
        exit={{ 
          y: "-100%",
          transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] } 
        }}
        className="fixed inset-0 z-50 bg-zinc-950 flex flex-col justify-between p-8 md:p-16"
      >
        {/* Top brand */}
        <div className="flex justify-between items-center w-full">
          <span className="font-display text-sm font-semibold tracking-widest text-zinc-500 uppercase">
            // VIVID / EDIT PORTFOLIO
          </span>
          <span className="text-zinc-500 text-xs font-mono">
            EST. 2026
          </span>
        </div>

        {/* Center content */}
        <div className="flex flex-col items-start gap-4">
          <div className="overflow-hidden">
            <motion.h1 
              initial={{ y: 80 }}
              animate={{ y: 0 }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="font-display text-4xl md:text-7xl font-extrabold text-white leading-tight"
            >
              CREATIVE POST-PRODUCTION
            </motion.h1>
          </div>
          <div className="overflow-hidden">
            <motion.p
              initial={{ y: 30, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-zinc-400 text-sm md:text-lg max-w-md font-sans"
            >
              Designing cinematic visual experiences and high-fidelity soundscapes.
            </motion.p>
          </div>
        </div>

        {/* Bottom stats / progress */}
        <div className="flex justify-between items-end w-full border-t border-white/5 pt-8">
          <div className="flex flex-col gap-1">
            <span className="text-zinc-500 text-[10px] tracking-wider uppercase font-semibold">System Diagnostics</span>
            <span className="text-green-500 text-xs font-mono flex items-center gap-2">
              <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-ping" />
              ONLINE & RENDERING
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span className="font-display text-5xl md:text-8xl font-black text-white select-none">
              {counter}
            </span>
            <span className="font-sans text-xl md:text-3xl font-bold text-red-500">%</span>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
};

export default Loader;
