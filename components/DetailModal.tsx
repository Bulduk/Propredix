'use client';

import { motion, AnimatePresence } from 'motion/react';
import { PredictionMarket } from '@/lib/data';
import { X, TrendingUp, ArrowDownRight, ArrowUpRight, Activity } from 'lucide-react';
import { useState } from 'react';
import { AreaChart, Area, XAxis, YAxis, ResponsiveContainer, Tooltip } from 'recharts';

interface DetailModalProps {
  market: PredictionMarket;
  onClose: () => void;
}

export default function DetailModal({ market, onClose }: DetailModalProps) {
  const [tradeAmount, setTradeAmount] = useState<number>(50);
  const [tradeSide, setTradeSide] = useState<'YES' | 'NO'>('YES');

  const [detailedChartData] = useState(() => market.chartData.map((d, i) => ({
    ...d,
    time: `${i}:00`,
    volume: Math.random() * 1000 + 500
  })));

  const [orderBookYes] = useState(() => [...Array(5)].map((_, i) => ({
    width: Math.random() * 80 + 20,
    price: market.yesProb - i,
    volume: Math.random() * 5000
  })));

  const [orderBookNo] = useState(() => [...Array(5)].map((_, i) => ({
    width: Math.random() * 80 + 20,
    price: market.noProb - i,
    volume: Math.random() * 5000
  })));

  const isUp = detailedChartData.length > 0 ? detailedChartData[detailedChartData.length - 1].value >= detailedChartData[0].value : true;
  const strokeColor = isUp ? '#10b981' : '#ef4444';
  const fillColor = isUp ? 'url(#colorUp)' : 'url(#colorDown)';

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex flex-col bg-theme-bg-start pointer-events-auto overflow-hidden">
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10 bg-black/20 backdrop-blur-md z-10">
          <div className="flex flex-col">
            <span className="text-xs font-bold text-theme-accent tracking-wider">{market.category}</span>
            <span className="text-sm text-white/60">Vol: {market.volume}</span>
          </div>
          <button onClick={onClose} className="p-2 rounded-full bg-white/5 hover:bg-white/10 transition-colors">
            <X className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto no-scrollbar pb-32">
          {/* Question */}
          <div className="p-6">
            <h2 className="text-2xl sm:text-3xl font-bold text-white leading-tight mb-4">
              {market.question}
            </h2>
            <div className="flex gap-4">
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-emerald-400">{market.yesProb}%</span>
                <span className="text-xs font-medium text-white/50 uppercase tracking-wider">Yes</span>
              </div>
              <div className="flex flex-col">
                <span className="text-3xl font-bold text-red-400">{market.noProb}%</span>
                <span className="text-xs font-medium text-white/50 uppercase tracking-wider">No</span>
              </div>
            </div>
          </div>

          {/* Large Chart */}
          <div className="h-64 w-full px-2 mb-6">
            {detailedChartData.length > 0 && (
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={detailedChartData}>
                  <defs>
                    <linearGradient id="colorUp" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0}/>
                    </linearGradient>
                    <linearGradient id="colorDown" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3}/>
                      <stop offset="95%" stopColor="#ef4444" stopOpacity={0}/>
                    </linearGradient>
                  </defs>
                  <XAxis dataKey="time" hide />
                  <YAxis domain={['dataMin - 5', 'dataMax + 5']} hide />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#000', borderColor: '#333', borderRadius: '8px' }}
                    itemStyle={{ color: '#fff' }}
                  />
                  <Area 
                    type="monotone" 
                    dataKey="value" 
                    stroke={strokeColor} 
                    fillOpacity={1} 
                    fill={fillColor} 
                    strokeWidth={2}
                  />
                </AreaChart>
              </ResponsiveContainer>
            )}
          </div>

          {/* Order Book (Simplified) */}
          <div className="px-6 mb-8">
            <h3 className="text-sm font-bold text-white/70 uppercase tracking-wider mb-4 flex items-center gap-2">
              <Activity className="w-4 h-4" /> Order Book
            </h3>
            <div className="flex gap-4">
              {/* YES Side */}
              <div className="flex-1 flex flex-col gap-1">
                {orderBookYes.map((item, i) => (
                  <div key={`yes-${i}`} className="relative h-8 flex items-center justify-between px-2 text-xs font-medium">
                    <div className="absolute right-0 top-0 bottom-0 bg-emerald-500/20" style={{ width: `${item.width}%` }} />
                    <span className="relative z-10 text-emerald-400">{item.price}¢</span>
                    <span className="relative z-10 text-white/60">${item.volume.toFixed(0)}</span>
                  </div>
                ))}
              </div>
              {/* NO Side */}
              <div className="flex-1 flex flex-col gap-1">
                {orderBookNo.map((item, i) => (
                  <div key={`no-${i}`} className="relative h-8 flex items-center justify-between px-2 text-xs font-medium">
                    <div className="absolute left-0 top-0 bottom-0 bg-red-500/20" style={{ width: `${item.width}%` }} />
                    <span className="relative z-10 text-white/60">${item.volume.toFixed(0)}</span>
                    <span className="relative z-10 text-red-400">{item.price}¢</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Trade Execution Fixed */}
        <div className="absolute bottom-0 left-0 w-full bg-theme-bg-end border-t border-white/10 p-6 pb-8">
          
          <div className="flex gap-2 mb-4 p-1 bg-black/40 rounded-xl border border-white/5">
            <button 
              onClick={() => setTradeSide('YES')}
              className={`flex-1 py-3 rounded-lg font-bold transition-all ${tradeSide === 'YES' ? 'bg-emerald-500/20 text-emerald-400 border border-emerald-500/50' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
            >
              Buy YES
            </button>
            <button 
              onClick={() => setTradeSide('NO')}
              className={`flex-1 py-3 rounded-lg font-bold transition-all ${tradeSide === 'NO' ? 'bg-red-500/20 text-red-400 border border-red-500/50' : 'text-white/50 hover:text-white hover:bg-white/5'}`}
            >
              Buy NO
            </button>
          </div>

          <div className="flex items-center gap-4 mb-4">
            <input 
              type="range" 
              min="10" 
              max="1000" 
              value={tradeAmount}
              onChange={(e) => setTradeAmount(Number(e.target.value))}
              className="flex-1 h-2 bg-white/10 rounded-lg appearance-none cursor-pointer accent-theme-primary"
            />
            <div className="w-24 bg-black/40 border border-white/10 rounded-lg py-2 px-3 text-center">
              <span className="text-white font-bold">${tradeAmount}</span>
            </div>
          </div>

          <button className="w-full py-4 rounded-xl bg-theme-primary hover:bg-theme-secondary text-white font-bold text-lg transition-colors shadow-[0_0_20px_var(--theme-primary)] opacity-90 hover:opacity-100">
            Submit Order
          </button>
        </div>

      </div>
    </AnimatePresence>
  );
}


