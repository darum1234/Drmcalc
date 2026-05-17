import React, { useState } from 'react';
import { cn } from '../lib/utils';
import { motion } from 'motion/react';
import { 
  SquareFunction, 
  Table as TableIcon, 
  Variable, 
  History, 
  ArrowLeftRight, 
  Activity,
  Calculator as CalcIcon,
  Delete
} from 'lucide-react';

interface PadProps {
  onAdd: (val: string) => void;
  onClear: () => void;
  onBackspace: () => void;
  onCalculate: () => void;
  onGraphOpen: () => void;
  onHistoryOpen: () => void;
  onUnitsOpen: () => void;
}

type Mode = 'basic' | 'scientific' | 'matrices' | 'calculus';

export const Pad: React.FC<PadProps> = ({ 
  onAdd, onClear, onBackspace, onCalculate, onGraphOpen, onHistoryOpen, onUnitsOpen 
}) => {
  const [mode, setMode] = useState<Mode>('basic');

  const renderBasic = () => (
    <div className="calc-grid">
      <button onClick={onClear} className="calc-btn text-red-500 bg-red-500/5 border-red-500/10 active:bg-red-500/20">AC</button>
      <button onClick={onBackspace} className="calc-btn calc-btn-op"><Delete size={22} /></button>
      <button onClick={() => onAdd('(')} className="calc-btn calc-btn-op text-lg font-mono text-blue-400">(</button>
      <button onClick={() => onAdd(')')} className="calc-btn calc-btn-op text-lg font-mono text-blue-400">)</button>

      <button onClick={() => onAdd('/')} className="calc-btn calc-btn-op text-2xl">÷</button>
      <button onClick={() => onAdd('7')} className="calc-btn">7</button>
      <button onClick={() => onAdd('8')} className="calc-btn">8</button>
      <button onClick={() => onAdd('9')} className="calc-btn">9</button>

      <button onClick={() => onAdd('*')} className="calc-btn calc-btn-op text-2xl">×</button>
      <button onClick={() => onAdd('4')} className="calc-btn">4</button>
      <button onClick={() => onAdd('5')} className="calc-btn">5</button>
      <button onClick={() => onAdd('6')} className="calc-btn">6</button>

      <button onClick={() => onAdd('-')} className="calc-btn calc-btn-op text-2xl">-</button>
      <button onClick={() => onAdd('1')} className="calc-btn">1</button>
      <button onClick={() => onAdd('2')} className="calc-btn">2</button>
      <button onClick={() => onAdd('3')} className="calc-btn">3</button>

      <button onClick={() => onAdd('+')} className="calc-btn calc-btn-op text-2xl">+</button>
      <button onClick={() => onAdd('0')} className="calc-btn col-span-1">0</button>
      <button onClick={() => onAdd('.')} className="calc-btn">.</button>
      <button onClick={onCalculate} className="calc-btn calc-btn-eq text-2xl">=</button>
    </div>
  );

  const renderScientific = () => (
    <div className="calc-grid">
      <button onClick={() => onAdd('sin(')} className="calc-btn text-sm font-mono text-blue-400">sin</button>
      <button onClick={() => onAdd('cos(')} className="calc-btn text-sm font-mono text-blue-400">cos</button>
      <button onClick={() => onAdd('tan(')} className="calc-btn text-sm font-mono text-blue-400">tan</button>
      <button onClick={() => onAdd('^')} className="calc-btn text-sm font-mono text-blue-400">xʸ</button>

      <button onClick={() => onAdd('log(')} className="calc-btn text-sm font-mono text-blue-400">log</button>
      <button onClick={() => onAdd('ln(')} className="calc-btn text-sm font-mono text-blue-400">ln</button>
      <button onClick={() => onAdd('sqrt(')} className="calc-btn text-sm font-mono text-blue-400">√x</button>
      <button onClick={() => onAdd('!')} className="calc-btn text-sm font-mono text-blue-400">x!</button>

      <button onClick={() => onAdd('pi')} className="calc-btn text-sm font-mono text-blue-400">π</button>
      <button onClick={() => onAdd('e')} className="calc-btn text-sm font-mono text-blue-400">e</button>
      <button onClick={() => onAdd('abs(')} className="calc-btn text-sm font-mono text-blue-400">|x|</button>
      <button onClick={() => onAdd('round(')} className="calc-btn text-sm font-mono text-blue-400">rnd</button>
      
      <button onClick={() => onAdd('7')} className="calc-btn">7</button>
      <button onClick={() => onAdd('8')} className="calc-btn">8</button>
      <button onClick={() => onAdd('9')} className="calc-btn">9</button>
      <button onClick={onCalculate} className="calc-btn calc-btn-eq text-2xl" style={{ gridRow: 'span 2' }}>=</button>
      
      <button onClick={() => onAdd('4')} className="calc-btn">4</button>
      <button onClick={() => onAdd('5')} className="calc-btn">5</button>
      <button onClick={() => onAdd('6')} className="calc-btn">6</button>
    </div>
  );

  const renderMatrices = () => (
    <div className="calc-grid">
      <button onClick={() => onAdd('[[],[]]')} className="calc-btn text-xs font-mono text-blue-400">2x2</button>
      <button onClick={() => onAdd('det(')} className="calc-btn text-xs font-mono text-blue-400">det</button>
      <button onClick={() => onAdd('inv(')} className="calc-btn text-xs font-mono text-blue-400">inv</button>
      <button onClick={() => onAdd('transpose(')} className="calc-btn text-xs font-mono text-blue-400">trn</button>
      
      <button onClick={() => onAdd('[')} className="calc-btn font-mono text-blue-400 text-lg">[</button>
      <button onClick={() => onAdd(']')} className="calc-btn font-mono text-blue-400 text-lg">]</button>
      <button onClick={() => onAdd(',')} className="calc-btn font-mono text-blue-400 text-lg">,</button>
      <button onClick={() => onAdd('concat(')} className="calc-btn text-xs font-mono text-blue-400">cat</button>

      <button onClick={() => onAdd('1')} className="calc-btn">1</button>
      <button onClick={() => onAdd('2')} className="calc-btn">2</button>
      <button onClick={() => onAdd('3')} className="calc-btn">3</button>
      <button onClick={onCalculate} className="calc-btn calc-btn-eq text-2xl">=</button>
      
      <button onClick={() => onAdd('dot(')} className="calc-btn col-span-2 text-xs font-mono text-blue-400">dot prod</button>
      <button onClick={() => onAdd('cross(')} className="calc-btn col-span-2 text-xs font-mono text-blue-400">cross prod</button>
    </div>
  );

  const renderCalculus = () => (
    <div className="calc-grid">
      <button onClick={() => onAdd('derivative(\'\', \'x\')')} className="calc-btn text-xs font-bold text-blue-400">d/dx</button>
      <button onClick={() => onAdd('simplify(\'\')')} className="calc-btn text-xs font-bold text-blue-400">SIMPLIFY</button>
      <button onClick={() => onAdd('solve(\'\', \'\')')} className="calc-btn text-xs font-bold text-blue-400">SOLVE</button>
      <button onClick={() => onAdd('i')} className="calc-btn text-blue-400 text-lg">i</button>

      <button onClick={() => onAdd('x')} className="calc-btn italic text-2xl font-mono">x</button>
      <button onClick={() => onAdd('y')} className="calc-btn italic text-2xl font-mono">y</button>
      <button onClick={() => onAdd('z')} className="calc-btn italic text-2xl font-mono">z</button>
      <button onClick={() => onAdd('f(x)')} className="calc-btn italic text-sm font-mono">f(x)</button>

      <button onClick={() => onAdd('0')} className="calc-btn">0</button>
      <button onClick={() => onAdd('.')} className="calc-btn">.</button>
      <button onClick={() => onBackspace()} className="calc-btn text-red-400/80"><Delete size={22} /></button>
      <button onClick={onCalculate} className="calc-btn calc-btn-eq text-2xl">=</button>
      
      <div className="col-span-4 p-2 text-[9px] text-white/20 uppercase tracking-[0.2em] font-bold text-center">
        Symbolic Computation Engine Enabled
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full bg-surface-bg rounded-t-[40px] overflow-hidden shadow-[0_-20px_50px_rgba(0,0,0,0.2)] border-t border-border-subtle">
      {/* Mode Switches */}
      <div className="flex bg-surface-card overflow-x-auto no-scrollbar border-b border-border-subtle">
        {[
          { id: 'basic', icon: CalcIcon, label: 'Basic' },
          { id: 'scientific', icon: SquareFunction, label: 'Science' },
          { id: 'matrices', icon: TableIcon, label: 'Matrix' },
          { id: 'calculus', icon: Variable, label: 'Symbol' },
        ].map((m) => (
          <button
            key={m.id}
            onClick={() => setMode(m.id as Mode)}
            className={cn(
              "flex flex-col items-center gap-1.5 px-8 pt-6 pb-4 transition-all relative min-w-[100px]",
              mode === m.id ? "text-blue-500" : "text-white/30 hover:text-white/60"
            )}
          >
            <m.icon size={22} className={cn("transition-transform duration-500", mode === m.id && "scale-110 drop-shadow-[0_0_8px_rgba(59,130,246,0.3)]")} />
            <span className="text-[9px] font-bold uppercase tracking-[0.15em]">{m.label}</span>
            {mode === m.id && (
              <motion.div 
                layoutId="activeTab"
                className="absolute bottom-0 left-4 right-4 h-1 bg-blue-500 rounded-t-full shadow-[0_0_15px_rgba(59,130,246,0.4)]" 
                transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
              />
            )}
          </button>
        ))}
      </div>

      {/* Main Grid area */}
      <div className="flex-1 pt-1 overflow-hidden">
        {mode === 'basic' && renderBasic()}
        {mode === 'scientific' && renderScientific()}
        {mode === 'matrices' && renderMatrices()}
        {mode === 'calculus' && renderCalculus()}
      </div>

      {/* Utility Toolbar */}
      <div className="px-8 pb-8 pt-1 flex justify-between items-center gap-4">
        {[
          { id: 'graph', icon: Activity, label: 'Graph', action: onGraphOpen },
          { id: 'history', icon: History, label: 'History', action: onHistoryOpen },
          { id: 'units', icon: ArrowLeftRight, label: 'Units', action: onUnitsOpen },
        ].map((tool) => (
          <button 
            key={tool.id}
            onClick={tool.action} 
            className="flex-1 flex flex-col items-center justify-center py-3 rounded-2xl bg-surface-card border border-border-subtle text-text-secondary hover:text-blue-500 hover:bg-blue-500/5 transition-all active:scale-95 group shadow-sm"
          >
            <tool.icon size={20} className="group-hover:scale-110 transition-transform duration-300" />
            <span className="text-[8px] font-black uppercase tracking-widest mt-1.5">{tool.label}</span>
          </button>
        ))}
      </div>

      {/* Home Indicator (Simulated) */}
      <div className="flex justify-center pb-3">
        <div className="w-32 h-1.5 bg-text-secondary/10 rounded-full" />
      </div>
    </div>
  );
};
