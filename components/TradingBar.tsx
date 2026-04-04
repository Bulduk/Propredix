'use client';

import { motion, AnimatePresence } from 'motion/react';
import { useState, useEffect } from 'react';

interface TradingBarProps {
  yesProb: number;
  noProb: number;
  onTrade: () => void;
}

interface Transaction {
  id: number;
  amount: number;
  side: 'YES' | 'NO';
  isWhale?: boolean;
}

export default function TradingBar({ yesProb, noProb, onTrade }: TradingBarProps) {
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [whaleRipple, setWhaleRipple] = useState<'YES' | 'NO' | null>(null);

  // Simulate live money flow and whale trades
  useEffect(() => {
    const interval = setInterval(() => {
      if (Math.random() > 0.6) {
        const side: 'YES' | 'NO' = Math.random() > 0.5 ? 'YES' : 'NO';
        const isWhale = Math.random() > 0.85; // 15% chance of whale trade
        const amount = isWhale ? Math.floor(Math.random() * 20000) + 5000 : Math.floor(Math.random() * 900) + 100;
        const newTx: Transaction = { id: Date.now(), amount, side, isWhale };
        
        setTransactions(prev => [...prev, newTx].slice(-5)); // Keep last 5
        
        if (isWhale) {
          setWhaleRipple(side);
          if (typeof window !== 'undefined' && window.navigator && window.navigator.vibrate) {
            window.navigator.vibrate(50); // Small vibration on mobile
          }
          setTimeout(() => setWhaleRipple(null), 1000);
        }
        
        // Remove after animation
        setTimeout(() => {
          setTransactions(prev => prev.filter(tx => tx.id !== newTx.id));
        }, 1500);
      }
    }, 800);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative w-full h-14 rounded-2xl bg-white/5 backdrop-blur-xl border border-white/10 overflow-hidden flex cursor-pointer group">
      
      {/* Background Fills */}
      <motion.div 
        className="absolute left-0 top-0 bottom-0 bg-gradient-to-r from-emerald-500/40 to-emerald-400/20 origin-left"
        initial={{ width: 0 }}
        animate={{ width: `${yesProb}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />
      <motion.div 
        className="absolute right-0 top-0 bottom-0 bg-gradient-to-l from-red-500/40 to-red-400/20 origin-right"
        initial={{ width: 0 }}
        animate={{ width: `${noProb}%` }}
        transition={{ duration: 1, ease: "easeOut" }}
      />

      {/* Whale Ripple Effect */}
      <AnimatePresence>
        {whaleRipple && (
          <motion.div
            initial={{ opacity: 0.8, scale: 0.5, x: whaleRipple === 'YES' ? '-50%' : '50%' }}
            animate={{ opacity: 0, scale: 2, x: whaleRipple === 'YES' ? '0%' : '0%' }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className={`absolute inset-0 z-0 ${whaleRipple === 'YES' ? 'bg-gradient-to-r from-emerald-500/50 to-transparent' : 'bg-gradient-to-l from-red-500/50 to-transparent'}`}
          />
        )}
      </AnimatePresence>

      {/* Center Divider */}
      <div className="absolute left-1/2 top-0 bottom-0 w-px bg-white/10 -translate-x-1/2 z-10" />

      {/* Interactive Areas */}
      <div 
        className="relative z-20 flex-1 flex items-center justify-start px-5 hover:bg-white/5 transition-colors"
        onClick={(e) => {
          e.stopPropagation();
          onTrade();
        }}
      >
        <div className="flex flex-col">
          <span className="text-emerald-400 font-bold text-lg leading-none">YES</span>
          <span className="text-white/60 text-xs font-medium mt-0.5">{yesProb}%</span>
        </div>
      </div>

      <div 
        className="relative z-20 flex-1 flex items-center justify-end px-5 hover:bg-white/5 transition-colors text-right"
        onClick={(e) => {
          e.stopPropagation();
          onTrade();
        }}
      >
        <div className="flex flex-col items-end">
          <span className="text-red-400 font-bold text-lg leading-none">NO</span>
          <span className="text-white/60 text-xs font-medium mt-0.5">{noProb}%</span>
        </div>
      </div>

      {/* Live Money Flow Animations */}
      <AnimatePresence>
        {transactions.map(tx => (
          <motion.div
            key={tx.id}
            initial={{ opacity: 0, y: 10, scale: 0.8 }}
            animate={{ opacity: 1, y: -20, scale: tx.isWhale ? 1.2 : 1 }}
            exit={{ opacity: 0, y: -40 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className={`absolute top-1/2 -translate-y-1/2 text-xs font-bold px-2 py-1 rounded-md shadow-lg pointer-events-none z-30 flex items-center gap-1 ${
              tx.side === 'YES' 
                ? `left-1/4 ${tx.isWhale ? 'bg-emerald-500/40 text-emerald-100 border-emerald-400' : 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30'} border` 
                : `right-1/4 ${tx.isWhale ? 'bg-red-500/40 text-red-100 border-red-400' : 'bg-red-500/20 text-red-300 border-red-500/30'} border`
            }`}
          >
            {tx.isWhale && <span>🐋</span>}
            +${tx.amount.toLocaleString()}
          </motion.div>
        ))}
      </AnimatePresence>

      {/* Hover Glow Effect */}
      <div className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none bg-gradient-to-r from-emerald-500/10 via-transparent to-red-500/10 z-10" />
    </div>
  );
}


