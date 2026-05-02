export interface PricePoint {
  date: string; // YYYY-MM-DD
  timestamp: number;
  price: number;
}

export interface Stock {
  symbol: string;
  name: string;
  sector: string;
  description: string;
  history: PricePoint[];
}

// Deterministic pseudo-random for stable mock data
function seeded(seed: number) {
  return () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
}

function generateHistory(
seed: number,
basePrice: number,
days: number,
drift = 0.0004,
volatility = 0.018)
: PricePoint[] {
  const rand = seeded(seed);
  const points: PricePoint[] = [];
  let price = basePrice;
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(today);
    d.setDate(today.getDate() - i);
    const shock = (rand() - 0.5) * 2 * volatility;
    price = Math.max(1, price * (1 + drift + shock));
    points.push({
      date: d.toISOString().slice(0, 10),
      timestamp: d.getTime(),
      price: Number(price.toFixed(2))
    });
  }
  return points;
}

export const STOCKS: Stock[] = [
{
  symbol: 'ACME',
  name: 'Acme Industries',
  sector: 'Industrials',
  description:
  'Diversified industrial manufacturing and logistics conglomerate.',
  history: generateHistory(7, 124, 365, 0.0006, 0.017)
},
{
  symbol: 'NOVA',
  name: 'Nova Semiconductors',
  sector: 'Technology',
  description:
  'Designer of high-performance semiconductors for AI workloads.',
  history: generateHistory(42, 88, 365, 0.0011, 0.026)
}];


export function getStock(symbol: string) {
  return STOCKS.find((s) => s.symbol === symbol);
}