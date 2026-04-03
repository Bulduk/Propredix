export type Category = 'CRYPTO' | 'SPORTS' | 'MACRO' | 'POLITICS' | 'TECH';

export interface PredictionMarket {
  id: string;
  category: Category;
  question: string;
  yesProb: number;
  noProb: number;
  aiPrediction: string;
  aiConfidence: number; // 0-100
  crowdSentiment: string;
  whaleActivity?: string;
  momentum?: string;
  timeLeft: string;
  isLive: boolean;
  image?: string;
  chartData: { time: string; value: number }[];
  volume: string;
}

const generateChartData = (start: number, volatility: number, trend: number) => {
  let current = start;
  return Array.from({ length: 20 }).map((_, i) => {
    current = current + (Math.random() - 0.5) * volatility + trend;
    return { time: `${i}h`, value: Math.max(1, Math.min(99, current)) };
  });
};

export const MOCK_MARKETS: PredictionMarket[] = [
  {
    id: 'm1',
    category: 'CRYPTO',
    question: 'Bitcoin will break $100k before EOY',
    yesProb: 68,
    noProb: 32,
    aiPrediction: '72% YES',
    aiConfidence: 85,
    crowdSentiment: 'Bullish',
    whaleActivity: 'High Accumulation',
    momentum: 'Strong Uptrend',
    timeLeft: '45d 12h',
    isLive: true,
    chartData: generateChartData(50, 10, 1),
    volume: '$12.4M',
  },
  {
    id: 'm2',
    category: 'SPORTS',
    question: 'Lakers to win the NBA Championship 2026',
    yesProb: 15,
    noProb: 85,
    aiPrediction: '12% YES',
    aiConfidence: 60,
    crowdSentiment: 'Skeptical',
    momentum: 'Fading',
    timeLeft: '3mo 4d',
    isLive: false,
    chartData: generateChartData(20, 5, -0.5),
    volume: '$2.1M',
  },
  {
    id: 'm3',
    category: 'MACRO',
    question: 'Fed cuts interest rates by 50bps in May',
    yesProb: 42,
    noProb: 58,
    aiPrediction: '45% YES',
    aiConfidence: 75,
    crowdSentiment: 'Divided',
    whaleActivity: 'Smart Money Selling',
    momentum: 'Volatile',
    timeLeft: '12d 8h',
    isLive: true,
    chartData: generateChartData(30, 15, 0.8),
    volume: '$45.8M',
  },
  {
    id: 'm4',
    category: 'TECH',
    question: 'OpenAI releases GPT-5 before July',
    yesProb: 82,
    noProb: 18,
    aiPrediction: '85% YES',
    aiConfidence: 92,
    crowdSentiment: 'Very Bullish',
    whaleActivity: 'Heavy Buying',
    momentum: 'Surging',
    timeLeft: '2mo 15d',
    isLive: true,
    chartData: generateChartData(60, 8, 1.5),
    volume: '$18.2M',
  },
  {
    id: 'm5',
    category: 'POLITICS',
    question: 'Incumbent wins the next general election',
    yesProb: 52,
    noProb: 48,
    aiPrediction: '50% YES',
    aiConfidence: 40,
    crowdSentiment: 'Neutral',
    timeLeft: '6mo 12d',
    isLive: false,
    chartData: generateChartData(50, 8, 0.2),
    volume: '$8.9M',
  }
];

