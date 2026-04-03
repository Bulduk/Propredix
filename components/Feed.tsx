'use client';

import { useState, useEffect } from 'react';
import { MOCK_MARKETS } from '@/lib/data';
import FeedCard from './FeedCard';
import ThemeSelector from './ThemeSelector';
import DetailModal from './DetailModal';
import QuickTradeModal from './QuickTradeModal';
import Header from './Header';
import { PredictionMarket } from '@/lib/data';

export default function Feed() {
  const [theme, setTheme] = useState('theme-default');
  const [selectedMarket, setSelectedMarket] = useState<PredictionMarket | null>(null);
  const [quickTradeMarket, setQuickTradeMarket] = useState<PredictionMarket | null>(null);

  useEffect(() => {
    document.body.className = theme;
  }, [theme]);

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
          />
        ))}
      </div>

      <ThemeSelector currentTheme={theme} onSelect={setTheme} />

      {selectedMarket && (
        <DetailModal 
          market={selectedMarket} 
          onClose={() => setSelectedMarket(null)} 
        />
      )}

      {quickTradeMarket && (
        <QuickTradeModal 
          market={quickTradeMarket} 
          onClose={() => setQuickTradeMarket(null)} 
        />
      )}
    </div>
  );
}

