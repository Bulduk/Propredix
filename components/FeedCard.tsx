'use client';

import { useRef, useState } from 'react';
import { motion, useAnimation, PanInfo } from 'motion/react';
import { PredictionMarket } from '@/lib/data';
import { Sparkles, Users, Activity } from 'lucide-react';
import MicroChart from './MicroChart';
import TradingBar from './TradingBar';
import SmartDataStack from './SmartDataStack';

interface FeedCardProps {
  market: PredictionMarket;
  index: number;
  onExpand: () => void;
  onQuickTrade: () => void;
}

export default function FeedCard({ market, index, onExpand, onQuickTrade }: FeedCardProps) {
  const controls = useAnimation();
  
  const lastTapRef = useRef<number>(0);
  const longPressTimerRef = useRef<NodeJS.Timeout | null>(null);
  const isDraggingRef = useRef(false);

  const handlePointerDown = () => {
    isDraggingRef.current = false;
    longPressTimerRef.current = setTimeout(() => {
      if (!isDraggingRef.current) {
        onQuickTrade();
      }
    }, 500); // 500ms for long press
  };

  const handlePointerUp = (e: React.PointerEvent) => {
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }
    
    if (isDraggingRef.current) return;

    const now = Date.now();
    const DOUBLE_TAP_DELAY = 300;
    
    if (now - lastTapRef.current < DOUBLE_TAP_DELAY) {
      // Double tap (can be used for something else now, maybe quick save)
      lastTapRef.current = 0;
    } else {
      // Single tap
      lastTapRef.current = now;
      // Wait a bit to see if it's a double tap before expanding
      setTimeout(() => {
        if (lastTapRef.current === now) {
          onExpand();
        }
      }, DOUBLE_TAP_DELAY);
    }
  };

  const handleDragEnd = (event: MouseEvent | TouchEvent | PointerEvent, info: PanInfo) => {
    isDraggingRef.current = true;
    if (longPressTimerRef.current) {
      clearTimeout(longPressTimerRef.current);
    }

    const SWIPE_THRESHOLD = 100;
    if (info.offset.x > SWIPE_THRESHOLD) {
      // Swipe Right -> Skip (visual feedback)
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    } else if (info.offset.x < -SWIPE_THRESHOLD) {
      // Swipe Left -> Save
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    } else {
      controls.start({ x: 0, transition: { type: 'spring', stiffness: 300, damping: 20 } });
    }
  };

  // Determine background gradient based on category
  const getCategoryGradient = () => {
    switch (market.category) {
      case 'CRYPTO':
        return 'from-[#0a0f24] via-[#130b29] to-[#000000]';
      case 'SPORTS':
        return 'from-[#022c22] via-[#064e3b] to-[#000000]';
      case 'MACRO':
        return 'from-[#2a0a00] via-[#451a03] to-[#000000]';
      case 'TECH':
        return 'from-[#1e0a3c] via-[#0f172a] to-[#000000]';
      default:
        return 'from-[#0f172a] via-[#1e1b4b] to-[#000000]';
    }
  };

  return (
    <motion.div 
      className="relative h-[100dvh] w-full snap-start snap-always overflow-hidden bg-black"
      drag="x"
      dragConstraints={{ left: 0, right: 0 }}
      dragElastic={0.2}
      onDragEnd={handleDragEnd}
      onPointerDown={handlePointerDown}
      onPointerUp={handlePointerUp}
      animate={controls}
      whileTap={{ scale: 0.98 }}
    >
      {/* Background with subtle animated gradient shift */}
      <motion.div 
        className={`absolute inset-0 w-[200%] h-[200%] -top-[50%] -left-[50%] bg-gradient-to-br ${getCategoryGradient()} opacity-90`}
        animate={{ 
          rotate: [0, 5, 0, -5, 0],
          scale: [1, 1.05, 1]
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
      />
      
      {/* Subtle Noise Texture */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none mix-blend-overlay" style={{ backgroundImage: 'url("data:image/svg+xml,%3Csvg viewBox=%220 0 200 200%22 xmlns=%22http://www.w3.org/2000/svg%22%3E%3Cfilter id=%22noiseFilter%22%3E%3CfeTurbulence type=%22fractalNoise%22 baseFrequency=%220.65%22 numOctaves=%223%22 stitchTiles=%22stitch%22/%3E%3C/filter%3E%3Crect width=%22100%25%22 height=%22100%25%22 filter=%22url(%23noiseFilter)%22/%3E%3C/svg%3E")' }} />

      {/* Content Container */}
      <div className="absolute inset-0 flex flex-col justify-end pb-24 px-4 sm:px-6 pointer-events-none">
        
        {/* Top Row */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <span className="px-3 py-1 text-xs font-bold tracking-wider rounded-full bg-white/5 backdrop-blur-md border border-white/10 text-white shadow-[0_0_10px_rgba(255,255,255,0.05)]">
              {market.category}
            </span>
            {market.isLive && (
              <span className="flex items-center gap-1 px-2 py-1 text-xs font-bold text-red-400 bg-red-500/10 rounded-full border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                LIVE
              </span>
            )}
          </div>
          <div className="text-sm font-medium text-white/70 bg-black/20 px-3 py-1 rounded-full backdrop-blur-sm border border-white/5">
            {market.timeLeft}
          </div>
        </div>

        {/* Main Question */}
        <h2 className="text-3xl sm:text-4xl font-bold text-white mb-4 leading-tight drop-shadow-lg max-w-[85%]">
          {market.question}
        </h2>

        {/* Signal Row */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-theme-primary/10 border border-theme-primary/20 backdrop-blur-md">
            <Sparkles className="w-3.5 h-3.5 text-theme-accent" />
            <span className="text-xs font-semibold text-theme-accent">{market.aiPrediction}</span>
          </div>
          <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-md">
            <Users className="w-3.5 h-3.5 text-white/70" />
            <span className="text-xs font-medium text-white/90">{market.crowdSentiment}</span>
          </div>
        </div>

        {/* Micro Chart */}
        <div className="h-16 w-full mb-6 opacity-80">
          <MicroChart data={market.chartData} />
        </div>

        {/* Trading Bar */}
        <div className="pointer-events-auto">
          <TradingBar 
            yesProb={market.yesProb} 
            noProb={market.noProb} 
            onTrade={() => onQuickTrade()} 
          />
        </div>
      </div>

      {/* Smart Data Stack (Right side) */}
      <div className="absolute right-4 bottom-32 flex flex-col items-end gap-4 pointer-events-auto z-10">
        <SmartDataStack 
          aiConfidence={market.aiConfidence}
          momentum={market.momentum}
          whaleActivity={market.whaleActivity}
        />
      </div>
    </motion.div>
  );
}

