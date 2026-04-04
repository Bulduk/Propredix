'use client';

import { useState } from 'react';
import { ShieldCheck, TrendingUp, Settings, BarChart2, Target, Briefcase, Users, Bot, Palette, Copy, MessageCircle, UserPlus, Wallet, ArrowUpRight, ArrowDownRight, History, ChevronDown, ChevronUp } from 'lucide-react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'motion/react';
import { ThemeType } from './AppContainer';
import PnLIndicator from './PnLIndicator';
import CopyTradeSheet from './CopyTradeSheet';

interface ProfilePageProps {
  theme: ThemeType;
  setTheme: (theme: ThemeType) => void;
}

type ProfileTab = 'portfolio' | 'performance' | 'predictions' | 'activity';

export default function ProfilePage({ theme, setTheme }: ProfilePageProps) {
  const [activeTab, setActiveTab] = useState<ProfileTab>('portfolio');
  const [isFollowing, setIsFollowing] = useState(false);
  const [isCopyTradeOpen, setIsCopyTradeOpen] = useState(false);

  return (
    <div className="w-full h-full bg-bg-base overflow-y-auto hide-scrollbar relative pb-32">
      {/* Cover Background (shorter) */}
      <div className="absolute top-0 left-0 w-full h-32 z-0 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-accent-from/40 to-accent-to/20" />
        <div className="absolute inset-0 backdrop-blur-3xl" />
        <div className="absolute bottom-0 left-0 w-full h-16 bg-gradient-to-t from-bg-base to-transparent" />
      </div>

      {/* Header Info (Tightened) */}
      <div className="relative z-10 px-4 pt-[calc(env(safe-area-inset-top,1rem)+1rem)] flex flex-col items-center text-center">
        <div className="relative w-16 h-16 rounded-full overflow-hidden border-2 border-bg-base mb-2 shadow-lg">
          <Image src="https://picsum.photos/id/1025/200/200" alt="Profile" fill className="object-cover" referrerPolicy="no-referrer" />
        </div>
        <h1 className="text-xl font-bold text-text-primary flex items-center gap-1 justify-center leading-tight">
          Jordan Lee <ShieldCheck size={16} className="text-accent-from" />
        </h1>
        <p className="text-text-secondary text-xs mb-3">@jordan_trades</p>
        
        {/* ONE LINE STATS */}
        <div className="flex items-center justify-center gap-3 text-sm font-bold bg-bg-surface/60 backdrop-blur-md px-4 py-2 rounded-full border border-border-color mb-4 shadow-sm">
          <PnLIndicator initialPnl={1240} />
          <span className="text-text-secondary/30">|</span>
          <PnLIndicator initialPnl={12.4} isPercentage />
          <span className="text-text-secondary/30">|</span>
          <span className="text-text-primary">68% WR</span>
          <span className="text-text-secondary/30">|</span>
          <span className="text-text-primary">342 trades</span>
        </div>

        {/* Collapsible AI Analysis */}
        <AIAnalysisCard />
      </div>

      {/* Sticky PnL Bar (Under header) */}
      <div className="sticky top-0 z-30 bg-bg-base/90 backdrop-blur-xl border-b border-border-color px-4 py-3 flex items-center justify-between shadow-sm">
        <div className="flex flex-col">
          <span className="text-[10px] text-text-secondary uppercase font-bold">Live Portfolio</span>
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-text-primary">$24,592.45</span>
            <PnLIndicator initialPnl={1240} />
          </div>
        </div>
        <div className="flex items-center gap-2">
          <div className="text-right">
            <span className="text-[10px] text-text-secondary uppercase font-bold block">Open</span>
            <span className="text-sm font-bold text-text-primary">4 Pos</span>
          </div>
          <button className="ml-2 px-3 py-1.5 bg-rose-500/10 text-rose-500 text-xs font-bold rounded-lg border border-rose-500/20 hover:bg-rose-500/20 transition-colors">
            Close All
          </button>
        </div>
      </div>

      {/* Tabs System (Swipeable, sticky top) */}
      <div className="sticky top-[60px] z-20 bg-bg-base/95 backdrop-blur-xl border-b border-border-color px-4 flex gap-6 overflow-x-auto hide-scrollbar pt-2">
        <TabButton active={activeTab === 'portfolio'} onClick={() => setActiveTab('portfolio')} label="Portfolio" />
        <TabButton active={activeTab === 'performance'} onClick={() => setActiveTab('performance')} label="Performance" />
        <TabButton active={activeTab === 'predictions'} onClick={() => setActiveTab('predictions')} label="Predictions" />
        <TabButton active={activeTab === 'activity'} onClick={() => setActiveTab('activity')} label="Activity" />
      </div>

      {/* Tab Content */}
      <div className="p-4">
        <AnimatePresence mode="wait">
          {activeTab === 'portfolio' && (
            <motion.div key="portfolio" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <PortfolioSection />
            </motion.div>
          )}
          {activeTab === 'performance' && (
            <motion.div key="performance" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
              <PerformanceSection />
            </motion.div>
          )}
          {activeTab === 'predictions' && (
            <motion.div key="predictions" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-center text-text-secondary py-8 text-sm">
              Recent predictions will appear here.
            </motion.div>
          )}
          {activeTab === 'activity' && (
            <motion.div key="activity" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="text-center text-text-secondary py-8 text-sm">
              Social activity will appear here.
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Thumb Friendly Action Zone (Sticky Bottom) */}
      <div className="fixed bottom-[72px] left-0 w-full px-4 py-3 bg-gradient-to-t from-bg-base via-bg-base to-transparent z-40 pointer-events-none">
        <div className="flex gap-2 max-w-md mx-auto pointer-events-auto">
          <button 
            onClick={() => setIsFollowing(!isFollowing)}
            className={`flex-1 flex items-center justify-center gap-2 py-3.5 font-bold rounded-xl text-sm transition-all shadow-lg ${isFollowing ? 'bg-bg-surface border border-border-color text-text-primary' : 'bg-text-primary text-bg-base hover:opacity-90'}`}
          >
            <UserPlus size={18} /> {isFollowing ? 'Following' : 'Follow'}
          </button>
          <button 
            onClick={() => setIsCopyTradeOpen(true)}
            className="flex-[1.5] flex items-center justify-center gap-2 py-3.5 bg-accent-from text-white font-bold rounded-xl text-sm shadow-[0_0_20px_rgba(var(--color-accent-from),0.3)] hover:opacity-90 transition-all"
          >
            <Copy size={18} /> Copy Trade
          </button>
          <button className="w-12 flex items-center justify-center bg-bg-surface border border-border-color text-text-primary rounded-xl shadow-lg hover:bg-bg-surface-solid transition-colors">
            <MessageCircle size={20} />
          </button>
        </div>
      </div>

      <CopyTradeSheet isOpen={isCopyTradeOpen} onClose={() => setIsCopyTradeOpen(false)} />
    </div>
  );
}

function AIAnalysisCard() {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="w-full max-w-md mx-auto bg-bg-surface/50 border border-border-color rounded-xl overflow-hidden mb-2 transition-all">
      <button 
        onClick={() => setExpanded(!expanded)}
        className="w-full flex items-center justify-between p-3 text-left"
      >
        <div className="flex items-center gap-2 min-w-0">
          <Bot size={16} className="text-accent-from flex-shrink-0" />
          <span className="text-xs font-bold text-text-primary flex-shrink-0">AI Profile Analysis</span>
          {!expanded && <span className="text-xs text-text-secondary truncate ml-2">- Strong momentum trader...</span>}
        </div>
        {expanded ? <ChevronUp size={16} className="text-text-secondary flex-shrink-0 ml-2" /> : <ChevronDown size={16} className="text-text-secondary flex-shrink-0 ml-2" />}
      </button>
      
      <AnimatePresence>
        {expanded && (
          <motion.div 
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            className="px-3 pb-3"
          >
            <div className="pt-2 border-t border-border-color/50">
              <ul className="text-xs text-text-primary space-y-2 text-left">
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-from mt-1 flex-shrink-0" /> Strong momentum trader with high success rate in tech markets.</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-from mt-1 flex-shrink-0" /> High risk appetite in crypto, often taking contrarian positions.</li>
                <li className="flex items-start gap-2"><span className="w-1.5 h-1.5 rounded-full bg-accent-from mt-1 flex-shrink-0" /> Consistent macro wins, specifically around interest rate decisions.</li>
              </ul>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function TabButton({ active, onClick, label }: { active: boolean, onClick: () => void, label: string }) {
  return (
    <button 
      onClick={onClick}
      className={`pb-3 text-sm font-bold whitespace-nowrap relative transition-colors ${active ? 'text-text-primary' : 'text-text-secondary hover:text-text-primary'}`}
    >
      {label}
      {active && (
        <motion.div layoutId="profile-tab" className="absolute bottom-0 left-0 w-full h-0.5 bg-text-primary rounded-t-full" />
      )}
    </button>
  );
}

function PerformanceSection() {
  return (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-3">
        <StatCard label="Trust Score" value="92" highlight />
        <StatCard label="Total ROI" value="+156%" color="text-emerald-500" />
        <StatCard label="Winrate" value="68%" />
        <StatCard label="Avg Return" value="+12.4%" />
        <StatCard label="Total Trades" value="342" />
        <StatCard label="Risk Level" value="High" color="text-rose-500" />
      </div>
    </div>
  );
}

function StatCard({ label, value, highlight, color }: { label: string, value: string, highlight?: boolean, color?: string }) {
  return (
    <div className={`bg-bg-surface border border-border-color rounded-2xl p-4 flex flex-col ${highlight ? 'bg-accent-from/5 border-accent-from/20' : ''}`}>
      <span className="text-[10px] text-text-secondary uppercase tracking-wider mb-1 font-bold">{label}</span>
      <span className={`text-xl font-bold ${highlight ? 'text-accent-from' : color || 'text-text-primary'}`}>{value}</span>
    </div>
  );
}

function PortfolioSection() {
  return (
    <div className="space-y-4 pb-10">
      {/* Active Positions */}
      <div>
        <div className="flex items-center justify-between mb-3">
          <h3 className="text-xs font-bold text-text-secondary uppercase tracking-wider">Active Positions</h3>
          <span className="text-xs font-bold text-text-primary bg-bg-surface px-2 py-1 rounded-md border border-border-color">4 Open</span>
        </div>
        <div className="space-y-3">
          <PositionCard title="BTC > $100k EOY" side="YES" entry="45¢" current="62¢" amount="$500" pnl={120} />
          <PositionCard title="Fed cuts rates May" side="NO" entry="80¢" current="65¢" amount="$250" pnl={-45} />
          <PositionCard title="SpaceX Mars Mission 2026" side="YES" entry="20¢" current="25¢" amount="$1,000" pnl={250} />
          <PositionCard title="ETH ETF Approval" side="YES" entry="60¢" current="58¢" amount="$2,000" pnl={-40} />
        </div>
      </div>
    </div>
  );
}

function PositionCard({ title, side, entry, current, amount, pnl }: { title: string, side: string, entry: string, current: string, amount: string, pnl: number }) {
  return (
    <motion.div 
      whileTap={{ scale: 0.98 }}
      className="bg-bg-surface border border-border-color p-3.5 rounded-2xl flex flex-col gap-3 cursor-pointer shadow-sm relative overflow-hidden hover:border-border-color/80 transition-colors"
    >
      <div className="flex justify-between items-start gap-2">
        <span className="text-sm font-bold text-text-primary leading-tight flex-1">{title}</span>
        <span className={`text-[10px] font-bold px-2 py-1 rounded-md flex-shrink-0 ${side === 'YES' ? 'bg-emerald-500/10 text-emerald-500 border border-emerald-500/20' : 'bg-rose-500/10 text-rose-500 border border-rose-500/20'}`}>
          {side}
        </span>
      </div>
      
      <div className="flex items-end justify-between mt-1">
        <div className="flex gap-4">
          <div className="flex flex-col">
            <span className="text-[10px] text-text-secondary font-bold uppercase">Size</span>
            <span className="text-sm font-bold text-text-primary">{amount}</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-text-secondary font-bold uppercase">Entry &rarr; Cur</span>
            <span className="text-sm font-bold text-text-secondary">{entry} <span className="text-text-primary">&rarr; {current}</span></span>
          </div>
        </div>
        
        <div className="flex flex-col items-end">
          <span className="text-[10px] text-text-secondary font-bold uppercase mb-0.5">Live P&L</span>
          <PnLIndicator initialPnl={pnl} />
        </div>
      </div>
    </motion.div>
  );
}
