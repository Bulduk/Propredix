'use client';

import { motion } from 'motion/react';
import { Activity, Brain, TrendingUp, Zap } from 'lucide-react';

interface SmartDataStackProps {
  aiConfidence: number;
  momentum?: string;
  whaleActivity?: string;
}

export default function SmartDataStack({ aiConfidence, momentum, whaleActivity }: SmartDataStackProps) {
  return (
    <div className="flex flex-col items-end gap-3">
      
      {/* AI Confidence Pulse */}
      <div className="flex flex-col items-center gap-1 group">
        <div className="relative w-12 h-12 flex items-center justify-center">
          {/* Outer Pulse */}
          <motion.div 
            className="absolute inset-0 rounded-full border-2 border-theme-accent/30"
            animate={{ scale: [1, 1.5], opacity: [0.8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: "easeOut" }}
          />
          {/* Inner Circle */}
          <div className="relative z-10 w-10 h-10 rounded-full bg-black/40 backdrop-blur-md border border-theme-accent/50 flex items-center justify-center shadow-[0_0_10px_rgba(var(--color-theme-accent),0.3)]">
            <Brain className="w-5 h-5 text-theme-accent" />
          </div>
          {/* Confidence Badge */}
          <div className="absolute -bottom-2 -right-2 bg-theme-accent text-black text-[10px] font-bold px-1.5 py-0.5 rounded-md shadow-lg">
            {aiConfidence}%
          </div>
        </div>
        <span className="text-[10px] font-medium text-white/60 uppercase tracking-wider mt-1">AI Signal</span>
      </div>

      {/* Momentum Indicator */}
      {momentum && (
        <div className="flex flex-col items-end gap-1 mt-2">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
            <TrendingUp className="w-4 h-4 text-emerald-400" />
            <span className="text-xs font-bold text-white/90">{momentum}</span>
          </div>
        </div>
      )}

      {/* Whale Activity */}
      {whaleActivity && (
        <div className="flex flex-col items-end gap-1 mt-1">
          <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10">
            <Zap className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-white/90">{whaleActivity}</span>
          </div>
        </div>
      )}

      {/* Flow Indicator (Money Movement) */}
      <div className="flex flex-col items-end gap-1 mt-1">
        <div className="flex items-center gap-2 px-3 py-2 rounded-xl bg-black/40 backdrop-blur-md border border-white/10 overflow-hidden relative">
          <Activity className="w-4 h-4 text-blue-400 relative z-10" />
          <span className="text-xs font-bold text-white/90 relative z-10">High Flow</span>
          
          {/* Animated Flow Background */}
          <motion.div 
            className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/20 to-transparent"
            animate={{ x: ['-100%', '200%'] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
          />
        </div>
      </div>

    </div>
  );
}
