import React from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface DisplayProps {
  expression: string;
  result: string;
  error: string | null;
}

export const Display: React.FC<DisplayProps> = ({ expression, result, error }) => {
  return (
    <div className="relative p-8 flex flex-col items-end justify-end min-h-[220px] overflow-hidden">
      {/* Background Glows */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/5 blur-[100px] -z-10" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-purple-600/5 blur-[100px] -z-10" />
      
      <div className="w-full text-right overflow-x-auto overflow-y-hidden no-scrollbar mb-4">
        <motion.div
          key={expression}
          initial={{ opacity: 0, x: 10 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-text-secondary text-xl font-mono whitespace-nowrap"
        >
          {expression || ' '}
        </motion.div>
      </div>
      
      <div className="w-full text-right overflow-x-auto overflow-y-hidden no-scrollbar">
        <AnimatePresence mode="wait">
          {error ? (
            <motion.div
              key="error"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="text-red-500 text-2xl font-semibold bg-red-500/10 px-4 py-2 rounded-xl inline-block"
            >
              {error}
            </motion.div>
          ) : (
            <motion.div
              key={result}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-text-primary text-6xl font-sans font-bold tracking-tighter leading-tight"
            >
              {result || '0'}
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      <div className="mt-8 w-full flex justify-between items-center text-[10px] text-text-secondary/40 font-bold uppercase tracking-[0.2em]">
        <span>RAD</span>
        <div className="flex gap-2">
          <span>HIST</span>
          <span>MEM</span>
        </div>
      </div>
    </div>
  );
};
