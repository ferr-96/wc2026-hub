export interface MarketConfig {
  market_id: string;
  display_name: string;
  currency: string;
  language: string;
  locale: string;
  timezone: string;
}

export interface MarketsFile {
  markets: MarketConfig[];
}
