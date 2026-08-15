import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Terminal, ShieldCheck, Cpu } from 'lucide-react';

export default function Preloader({ onComplete }) {
  const [progress, setProgress] = useState(0);
  const [statusIndex, setStatusIndex] = useState(0);
  const [isFinished, setIsFinished] = useState(false);

  const statuses = [
    "Booting portfolio environment...",
    "Initializing neural profile: Chandan Kumbhakar...",
    "Compiling Node.js & Express REST architectures...",
    "Connecting MongoDB database & Mongoose schemas...",
    "Synchronizing AI/ML data preprocessing engine...",
    "Launching interactive developer workspace..."
  ];

  useEffect(() => {
    const timer = setInterval(() => {
      setProgress((prev) => {
        if (prev >= 100) {
          clearInterval(timer);
          setTimeout(() => {
            setIsFinished(true);
            setTimeout(onComplete, 600);
          }, 300);
          return 100;
        }
        const increment = Math.floor(Math.random() * 8) + 4;
        const next = Math.min(prev + increment, 100);
        
        const idx = Math.min(
          Math.floor((next / 100) * statuses.length),
          statuses.length - 1
        );
        setStatusIndex(idx);
        return next;
      });
    }, 90);

    return () => clearInterval(timer);
  }, [onComplete, statuses.length]);

  return (
    <AnimatePresence>
      {!isFinished && (
        <motion.div
          exit={{ opacity: 0, scale: 0.98 }}
          transition={{ duration: 0.7, ease: [0.4, 0, 0.2, 1] }}
          className="fixed inset-0 z-[100000] bg-[#030305] flex flex-col items-center justify-center p-6 select-none"
        >
          {/* Background subtle radial glow */}
          <div className="absolute w-96 h-96 bg-cyber-blue/10 rounded-full blur-3xl pointer-events-none"></div>

          <div className="relative z-10 flex flex-col items-center max-w-md w-full">
            {/* Glowing Logo Avatar */}
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="relative w-24 h-24 mb-8 flex items-center justify-center"
            >
              <div className="absolute inset-0 rounded-3xl bg-gradient-to-tr from-cyber-blue to-cyber-purple opacity-30 blur-xl animate-pulse"></div>
              <div className="relative w-20 h-20 rounded-2xl bg-[#0c0c14] border-2 border-cyber-blue/60 flex items-center justify-center shadow-glow-blue">
                <span className="font-mono text-2xl font-bold tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-purple-400">
                  CK
                </span>
              </div>
            </motion.div>

            {/* Progress bar container */}
            <div className="w-full max-w-xs h-1.5 bg-white/5 rounded-full overflow-hidden mb-5 border border-white/10 p-0.5">
              <motion.div
                className="h-full rounded-full bg-gradient-to-r from-cyber-blue via-cyber-purple to-cyber-cyan"
                style={{ width: `${progress}%` }}
                transition={{ ease: "easeOut" }}
              />
            </div>

            {/* Percentage & Status Text */}
            <div className="flex items-center justify-between w-full max-w-xs font-mono text-xs text-gray-400 mb-2">
              <span className="flex items-center gap-1.5 text-cyber-blue">
                <Terminal className="w-3.5 h-3.5 animate-spin-slow" />
                SYSTEM_INIT
              </span>
              <span className="font-bold text-white">{progress}%</span>
            </div>

            <p className="font-mono text-xs text-gray-400 h-6 text-center tracking-wide">
              {statuses[statusIndex]}
            </p>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
