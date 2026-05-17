import React from 'react';
import { X, Trash2, Clock } from 'lucide-react';
import { HistoryItem } from '../hooks/useCalculator';
import { motion } from 'motion/react';

interface HistorySidebarProps {
  history: HistoryItem[];
  onRecall: (item: HistoryItem) => void;
  onClose: () => void;
  onClear: () => void;
}

export const HistorySidebar: React.FC<HistorySidebarProps> = ({ history, onRecall, onClose, onClear }) => {
  return (
    <div className="flex flex-col h-full bg-[#111111]">
      <div className="p-4 border-b border-[#2D2D2D] flex items-center justify-between">
        <h3 className="text-lg font-medium flex items-center gap-2">
          <Clock size={18} /> History
        </h3>
        <div className="flex gap-2">
          <button onClick={onClear} className="p-2 hover:bg-[#2D2D2D] rounded-full text-red-400">
            <Trash2 size={20} />
          </button>
          <button onClick={onClose} className="p-2 hover:bg-[#2D2D2D] rounded-full">
            <X size={20} />
          </button>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto custom-scrollbar p-2 space-y-1">
        {history.length === 0 ? (
          <div className="h-full flex flex-col items-center justify-center text-[#9CA3AF] opacity-50 p-6 text-center">
            <Clock size={48} strokeWidth={1} className="mb-4" />
            <p>Your calculation history will appear here.</p>
          </div>
        ) : (
          history.map((item) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => onRecall(item)}
              className="w-full p-4 rounded-xl hover:bg-[#1C1C1C] transition-colors text-right border border-transparent hover:border-[#2D2D2D] group"
            >
              <p className="text-[#9CA3AF] text-sm font-mono truncate mb-1 group-hover:text-blue-400">
                {item.expression}
              </p>
              <p className="text-white text-xl font-mono font-medium truncate">
                = {item.result}
              </p>
            </motion.button>
          ))
        )}
      </div>
    </div>
  );
};
