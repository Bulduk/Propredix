'use client';

import { useState } from 'react';
import { MOCK_MARKETS } from '@/lib/data';
import FeedCard from './FeedCard';
import DetailModal from './DetailModal';
import TradeBottomSheet from './TradeBottomSheet';
import Header from './Header';
import { PredictionMarket } from '@/lib/data';
import SignalDetailModal, { SignalType } from './SignalDetailModal';

export default function Feed() {
  const [selectedMarket, setSelectedMarket] = useState<PredictionMarket | null>(null);
  const [quickTradeMarket, setQuickTradeMarket] = useState<PredictionMarket | null>(null);
  const [activeSignal, setActiveSignal] = useState<{type: SignalType, market: PredictionMarket} | null>(null);

  return (
    <div className="relative h-full w-full">
      <Header />
      
      <div className="h-full w-full overflow-y-scroll snap-y snap-mandatory no-scrollbar">
        {MOCK_MARKETS.map((market, index) => (
          <FeedCard 
            key={market.id} 
            market={market} 
            index={index}
            onExpand={() => setSelectedMarket(market)}
            onQuickTrade={() => setQuickTradeMarket(market)}
            onOpenSignal={(type) => setActiveSignal({ type, market })}
          />
        ))}
      </div>

      {selectedMarket && (
        <DetailModal 
          market={selectedMarket} 
          onClose={() => setSelectedMarket(null)} 
        />
      )}

      {quickTradeMarket && (
        <TradeBottomSheet 
          market={quickTradeMarket} 
          onClose={() => setQuickTradeMarket(null)} 
        />
      )}

      {activeSignal && (
        <SignalDetailModal 
          type={activeSignal.type}
          market={activeSignal.market}
          onClose={() => setActiveSignal(null)}
        />
      )}
    </div>
  );
}

