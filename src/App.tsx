import { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useCalculator } from './hooks/useCalculator';
import { Display } from './components/Display';
import { Pad } from './components/Pad';
import { GraphingView } from './components/GraphingView';
import { HistorySidebar } from './components/HistorySidebar';
import { UnitConverter } from './components/UnitConverter';
import { Splash } from './components/Splash';
import { Settings, Info, Share2, Smartphone, Battery, Wifi, Signal, Sun, Moon } from 'lucide-react';
import { cn } from './lib/utils';

type ActiveView = 'calc' | 'graph' | 'history' | 'units';

export default function App() {
  const { 
    expression, 
    setExpression,
    result, 
    history, 
    error, 
    addToExpression, 
    clearAll, 
    backspace, 
    calculate, 
    recallHistory 
  } = useCalculator();

  const [activeView, setActiveView] = useState<ActiveView>('calc');
  const [showInstallHint, setShowInstallHint] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const [isBooting, setIsBooting] = useState(true);
  const [theme, setTheme] = useState<'light' | 'dark'>('dark');

  const isStandalone = useMemo(() => {
    return window.matchMedia('(display-mode: standalone)').matches || (window.navigator as any).standalone === true;
  }, []);

  useEffect(() => {
    const savedTheme = localStorage.getItem('calc-theme') as 'light' | 'dark';
    if (savedTheme) {
      setTheme(savedTheme);
      document.body.classList.toggle('light', savedTheme === 'light');
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'dark' ? 'light' : 'dark';
    setTheme(newTheme);
    localStorage.setItem('calc-theme', newTheme);
    document.body.classList.toggle('light', newTheme === 'light');
  };

  useEffect(() => {
    // Simulate boot sequence
    const timer = setTimeout(() => setIsBooting(false), 2500);
    
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });

    return () => clearTimeout(timer);
  }, []);

  const closeView = () => setActiveView('calc');

  const handleInstall = async () => {
    if (!deferredPrompt) {
      setShowInstallHint(true);
      return;
    }
    deferredPrompt.prompt();
    const { outcome } = await deferredPrompt.userChoice;
    console.log(`User response to the install prompt: ${outcome}`);
    setDeferredPrompt(null);
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'OmniCalc Pro',
          text: 'The most advanced scientific calculator app.',
          url: window.location.href,
        });
      } catch (err: any) {
        if (err.name !== 'AbortError') console.error('Error sharing', err);
      }
    } else {
      navigator.clipboard.writeText(window.location.href);
      alert('Link copied to clipboard!');
    }
  };

  return (
    <div className="flex items-center justify-center h-screen bg-surface-bg font-sans transition-colors duration-300">
      <AnimatePresence>
        {isBooting && <Splash />}
      </AnimatePresence>

      <div className={cn(
        "relative w-full max-w-[450px] h-full overflow-hidden bg-surface-bg flex flex-col transition-all duration-700 ease-out",
        !isStandalone && "sm:h-[95vh] sm:max-h-[900px] sm:rounded-[50px] sm:shadow-[0_50px_100px_-20px_rgba(0,0,0,1)] sm:border sm:border-white/5 sm:scale-95"
      )}>
        
        {/* iOS style Status Bar - Hidden in Standalone */}
        {!isStandalone && (
          <div className="flex items-center justify-between px-10 pt-10 pb-2 z-10 bg-transparent text-text-secondary text-[12px] font-bold">
            <span>{new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}</span>
            <div className="flex items-center gap-1.5">
              <Signal size={14} fill="currentColor" strokeWidth={0} />
              <Wifi size={14} />
              <Battery size={18} className="rotate-0" />
            </div>
          </div>
        )}

        {/* Dynamic Notch (Simulated) - Hidden in Standalone */}
        {!isStandalone && (
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-32 h-8 bg-black rounded-3xl z-40 flex items-center justify-center sm:block hidden">
            <div className="w-1.5 h-1.5 rounded-full bg-white/5 absolute right-4" />
          </div>
        )}

        {/* Header/Banner - Hidden in Standalone */}
        {!isStandalone && (
          <div className="flex items-center justify-between px-8 py-4 z-10">
            <div className="flex flex-col">
              <span className="text-[10px] uppercase tracking-[0.3em] text-blue-500 font-black">Pro Series</span>
              <span className="text-sm font-bold text-text-primary">drmCalc</span>
            </div>
            <div className="flex gap-2">
              <button onClick={handleShare} className="p-2.5 rounded-xl bg-surface-card border border-border-subtle text-text-secondary hover:text-text-primary transition-all active:scale-90" title="Share App">
                <Share2 size={18} />
              </button>
              <button onClick={handleInstall} className={cn("p-2.5 rounded-xl bg-surface-card border border-border-subtle transition-all active:scale-90", deferredPrompt ? "text-blue-500" : "text-text-secondary")} title="Install App">
                <Smartphone size={18} />
              </button>
            </div>
          </div>
        )}

        {/* Install Hint Overlay */}
        <AnimatePresence>
          {showInstallHint && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              className="absolute top-24 left-8 right-8 bg-[#1C1C1C] border border-blue-500/30 rounded-3xl p-6 z-[60] shadow-2xl backdrop-blur-xl"
            >
              <h4 className="text-blue-400 text-sm font-bold uppercase tracking-wider mb-3">Install on your device</h4>
              <div className="text-white/60 text-xs leading-relaxed mb-6 font-medium">
                Unlock the full full-screen professional experience.
                <div className="mt-4 space-y-2 text-white/40">
                  <p>• Android: Tap <b className="text-white">⋮</b> &gt; <b className="text-white">Install</b></p>
                  <p>• iOS: Tap <b className="text-white">Share</b> &gt; <b className="text-white">Home Screen</b></p>
                </div>
              </div>
              <button 
                onClick={() => setShowInstallHint(false)}
                className="w-full bg-blue-600 font-bold text-xs uppercase tracking-widest py-4 rounded-xl hover:bg-blue-500 shadow-xl shadow-blue-600/20 active:scale-95 transition-all"
              >
                Dismiss
              </button>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col relative overflow-hidden">
          <AnimatePresence mode="wait">
            {activeView === 'calc' && (
              <motion.div
                key="calc"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="flex-1 flex flex-col h-full"
              >
                <div className="flex-shrink-0">
                  <Display expression={expression} result={result} error={error} />
                </div>
                <div className="flex-1 mt-auto">
                  <Pad 
                    onAdd={addToExpression} 
                    onClear={clearAll} 
                    onBackspace={backspace} 
                    onCalculate={calculate}
                    onGraphOpen={() => setActiveView('graph')}
                    onHistoryOpen={() => setActiveView('history')}
                    onUnitsOpen={() => setActiveView('units')}
                  />
                </div>
              </motion.div>
            )}

            {activeView === 'graph' && (
              <motion.div
                key="graph"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300, mass: 0.8 }}
                className="absolute inset-x-0 bottom-0 top-[10%] z-20 rounded-t-[40px] overflow-hidden"
              >
                <div className="h-full bg-[#111111] shadow-2xl border-t border-white/10">
                  <GraphingView onClose={closeView} initialEquation={expression || 'x^2'} />
                </div>
              </motion.div>
            )}

            {activeView === 'history' && (
              <motion.div
                key="history"
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="absolute inset-0 z-[70] bg-[#050505]"
              >
                <HistorySidebar 
                  history={history} 
                  onRecall={(item) => {
                    recallHistory(item);
                    closeView();
                  }} 
                  onClose={closeView}
                  onClear={() => {
                    localStorage.removeItem('calc-history');
                    window.location.reload();
                  }}
                />
              </motion.div>
            )}

            {activeView === 'units' && (
              <motion.div
                key="units"
                initial={{ y: '100%' }}
                animate={{ y: 0 }}
                exit={{ y: '100%' }}
                transition={{ type: 'spring', damping: 30, stiffness: 300 }}
                className="absolute inset-x-0 bottom-0 top-[10%] z-20 rounded-t-[40px] overflow-hidden"
              >
                <div className="h-full bg-[#111111] shadow-2xl border-t border-white/10">
                  <UnitConverter onClose={closeView} />
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}

