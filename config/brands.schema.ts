export interface BrandConfig {
  brand_id: string;
  slug: string;
  display_name: string;
  market_id: string;
  theme: {
    primary: string;
    secondary: string;
    logo_url: string;
    logo_dark_url: string;
    font_family?: string;
  };
  urls: {
    deposit: string;
    support: string;
    terms: string;
  };
  telegram: {
    bot_token_env: string;
    channel_id: string;
  };
  features: {
    prediction_game: boolean;
    push_notifications: boolean;
    leaderboard: boolean;
  };
}

export interface BrandsFile {
  brands: BrandConfig[];
}
