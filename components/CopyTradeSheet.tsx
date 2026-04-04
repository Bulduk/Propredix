'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { X, Copy, ShieldAlert, Settings2, Zap } from 'lucide-react';

interface CopyTradeSheetProps {
  isOpen: boolean;
  onClose: () => void;
}

export default function CopyTradeSheet({ isOpen, onClose }: CopyTradeSheetProps) {
  const [allocation, setAllocation] = useState(10);
  const [riskLevel, setRiskLevel] = useState('Medium');
  const [autoCopy, setAutoCopy] = useState(true);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleConfirm = () => {
    setIsSuccess(true);
    setTimeout(() => {
      setIsSuccess(false);
      onClose();
    }, 1500);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 25, stiffness: 200 }}
            className="fixed bottom-0 left-0 w-full bg-bg-base border-t border-border-color rounded-t-3xl z-50 p-5 pb-8 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]"
          >
            <div className="w-12 h-1.5 bg-border-color rounded-full mx-auto mb-6" />
            
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-text-primary flex items-center gap-2">
                <Copy className="text-accent-from" /> Copy Trade Setup
              </h2>
              <button onClick={onClose} className="p-2 bg-bg-surface rounded-full text-text-secondary hover:text-text-primary">
                <X size={20} />
              </button>
            </div>

            {isSuccess ? (
              <motion.div 
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="py-12 flex flex-col items-center justify-center text-center"
              >
                <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mb-4 shadow-[0_0_30px_rgba(16,185,129,0.3)]">
                  <Zap className="text-emerald-500 w-8 h-8" />
                </div>
                <h3 className="text-xl font-bold text-emerald-500 mb-2">Auto-Copy Activated</h3>
                <p className="text-text-secondary text-sm">You are now copying Jordan Lee&apos;s trades.</p>
              </motion.div>
            ) : (
              <div className="space-y-6">
                {/* Allocation */}
                <div>
                  <div className="flex justify-between mb-2">
                    <label className="text-sm font-bold text-text-primary">Portfolio Allocation</label>
                    <span className="text-sm font-bold text-accent-from">{allocation}%</span>
                  </div>
                  <input 
                    type="range" 
                    min="1" 
                    max="100" 
                    value={allocation} 
                    onChange={(e) => setAllocation(Number(e.target.value))}
                    className="w-full accent-accent-from h-2 bg-bg-surface rounded-lg appearance-none cursor-pointer"
                  />
                  <p className="text-xs text-text-secondary mt-2">Max limit per trade: ${(24592.45 * (allocation/100)).toFixed(2)}</p>
                </div>

                {/* Risk Level */}
                <div>
                  <label className="text-sm font-bold text-text-primary mb-3 block">Risk Multiplier</label>
                  <div className="flex gap-2">
                    {['Low', 'Medium', 'High'].map(level => (
                      <button 
                        key={level}
                        onClick={() => setRiskLevel(level)}
                        className={`flex-1 py-2.5 rounded-xl text-sm font-bold transition-all border ${
                          riskLevel === level 
                            ? 'bg-accent-from/10 border-accent-from text-accent-from' 
                            : 'bg-bg-surface border-border-color text-text-secondary hover:border-text-secondary'
                        }`}
                      >
                        {level}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Auto Copy Toggle */}
                <div className="flex items-center justify-between bg-bg-surface border border-border-color p-4 rounded-xl">
                  <div className="flex items-center gap-3">
                    <Settings2 className="text-text-secondary" size={20} />
                    <div>
                      <h4 className="text-sm font-bold text-text-primary">Auto-Copy New Trades</h4>
                      <p className="text-xs text-text-secondary">Automatically mirror future positions</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => setAutoCopy(!autoCopy)}
                    className={`w-12 h-6 rounded-full transition-colors relative ${autoCopy ? 'bg-emerald-500' : 'bg-border-color'}`}
                  >
                    <motion.div 
                      layout
                      className="w-5 h-5 bg-white rounded-full absolute top-0.5"
                      animate={{ left: autoCopy ? '26px' : '2px' }}
                      transition={{ type: "spring", stiffness: 500, damping: 30 }}
                    />
                  </button>
                </div>

                {/* Warning */}
                <div className="flex items-start gap-2 text-xs text-amber-500/80 bg-amber-500/10 p-3 rounded-lg border border-amber-500/20">
                  <ShieldAlert size={16} className="flex-shrink-0 mt-0.5" />
                  <p>Copy trading involves significant risk. You may lose your allocated capital if the trader&apos;s positions fail.</p>
                </div>

                {/* Confirm Button */}
                <button 
                  onClick={handleConfirm}
                  className="w-full py-4 bg-accent-from text-white rounded-xl font-bold text-lg shadow-[0_0_20px_rgba(var(--color-accent-from),0.3)] hover:opacity-90 transition-opacity"
                >
                  Confirm & Start Copying
                </button>
              </div>
            )}
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
