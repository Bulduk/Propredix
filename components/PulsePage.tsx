'use client';

import { useState, useEffect } from 'react';
import { Activity, Zap, Bot, TrendingUp, ArrowRight, Clock } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { MOCK_MARKETS } from '@/lib/data';

type PulseEvent = {
  id: string;
  type: 'TRADE' | 'WHALE' | 'AI_SIGNAL' | 'RESOLUTION';
  marketId: string;
  marketTitle: string;
  message: string;
  timestamp: Date;
  metadata?: any;
};

export default function PulsePage() {
  const [events, setEvents] = useState<PulseEvent[]>([]);

  // Simulate incoming events
  useEffect(() => {
    const generateEvent = () => {
      const market = MOCK_MARKETS[Math.floor(Math.random() * MOCK_MARKETS.length)];
      const types: PulseEvent['type'][] = ['TRADE', 'WHALE', 'AI_SIGNAL'];
      const type = types[Math.floor(Math.random() * types.length)];
      
      let message = '';
      let metadata: any = {};
      
      if (type === 'TRADE') {
        const side = Math.random() > 0.5 ? 'YES' : 'NO';
        const amount = Math.floor(Math.random() * 500) + 50;
        message = `New trade: $${amount} on ${side}`;
        metadata = { side, amount };
      } else if (type === 'WHALE') {
        const side = Math.random() > 0.5 ? 'YES' : 'NO';
        const amount = Math.floor(Math.random() * 50000) + 10000;
        message = `Whale alert: $${amount.toLocaleString()} on ${side}`;
        metadata = { side, amount };
      } else if (type === 'AI_SIGNAL') {
        const confidence = Math.floor(Math.random() * 30) + 70;
        message = `AI Confidence shift: ${confidence}% probability`;
        metadata = { confidence };
      }

      const newEvent: PulseEvent = {
        id: Math.random().toString(36).substring(7),
        type,
        marketId: market.id,
        marketTitle: market.question,
        message,
        timestamp: new Date(),
        metadata
      };

      setEvents(prev => [newEvent, ...prev].slice(0, 50));
    };

    // Initial events
    for(let i=0; i<5; i++) generateEvent();

    const interval = setInterval(generateEvent, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="w-full h-full bg-bg-base overflow-y-auto pb-28 hide-scrollbar">
      <div className="sticky top-0 z-30 bg-bg-base/80 backdrop-blur-2xl border-b border-border-color pt-[env(safe-area-inset-top,1rem)]">
        <div className="flex items-center justify-between px-4 py-4">
          <h1 className="text-2xl font-bold text-text-primary flex items-center gap-2">
            <Activity className="text-accent-from" /> Pulse
          </h1>
          <div className="flex items-center gap-2 text-xs font-bold px-3 py-1.5 bg-emerald-500/10 text-emerald-500 rounded-full border border-emerald-500/20">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" /> LIVE
          </div>
        </div>
      </div>

      <div className="px-4 py-4 space-y-4">
        <AnimatePresence initial={false}>
          {events.map((event) => (
            <motion.div
              key={event.id}
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.3 }}
              className="bg-bg-surface border border-border-color rounded-2xl p-4 shadow-sm"
            >
              <div className="flex items-start gap-3">
                <div className={`p-2 rounded-full ${
                  event.type === 'WHALE' ? 'bg-amber-500/10 text-amber-500 border border-amber-500/20' :
                  event.type === 'AI_SIGNAL' ? 'bg-purple-500/10 text-purple-500 border border-purple-500/20' :
                  'bg-blue-500/10 text-blue-500 border border-blue-500/20'
                }`}>
                  {event.type === 'WHALE' && <Zap size={18} />}
                  {event.type === 'AI_SIGNAL' && <Bot size={18} />}
                  {event.type === 'TRADE' && <TrendingUp size={18} />}
                </div>
                
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs font-bold text-text-secondary uppercase tracking-wider">
                      {event.type.replace('_', ' ')}
                    </span>
                    <span className="text-xs text-text-secondary flex items-center gap-1">
                      <Clock size={10} />
                      {event.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' })}
                    </span>
                  </div>
                  
                  <p className="text-sm font-medium text-text-primary mb-1 truncate">
                    {event.marketTitle}
                  </p>
                  
                  <div className="flex items-center justify-between">
                    <p className={`text-sm font-bold ${
                      event.metadata?.side === 'YES' ? 'text-emerald-500' :
                      event.metadata?.side === 'NO' ? 'text-rose-500' :
                      'text-text-primary'
                    }`}>
                      {event.message}
                    </p>
                    <button className="text-text-secondary hover:text-text-primary transition-colors">
                      <ArrowRight size={16} />
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
