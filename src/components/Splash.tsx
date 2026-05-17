import React from 'react';
import { motion } from 'motion/react';
import { Calculator } from 'lucide-react';

export const Splash: React.FC = () => {
  return (
    <motion.div
      initial={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="absolute inset-0 z-[100] bg-[#050505] flex flex-col items-center justify-center p-8"
    >
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative"
      >
        <div className="absolute inset-0 bg-blue-500 blur-3xl opacity-20 animate-pulse" />
        <div className="relative bg-[#141414] p-8 rounded-[40px] border border-white/[0.05] shadow-2xl">
          <Calculator size={120} className="text-blue-500" strokeWidth={1} />
        </div>
      </motion.div>

      <motion.div
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4, duration: 0.8 }}
        className="mt-12 text-center"
      >
        <h1 className="text-3xl font-bold tracking-tight text-white mb-2">drmCalc</h1>
        <p className="text-white/40 text-sm font-medium tracking-[0.2em] uppercase">Intelligence in every calc</p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-16 flex flex-col items-center gap-4"
      >
        <div className="w-48 h-1 bg-white/5 rounded-full overflow-hidden">
          <motion.div
            initial={{ x: "-100%" }}
            animate={{ x: "0%" }}
            transition={{ duration: 2, ease: "easeInOut" }}
            className="w-full h-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]"
          />
        </div>
        <span className="text-[10px] text-white/20 uppercase tracking-widest font-bold">Loading System Assets</span>
      </motion.div>
    </motion.div>
  );
};
