export type CurrencyCode = 'USD' | 'EUR' | 'BTC';

export interface AwesomeApiQuote {
  code: CurrencyCode;
  codein: 'BRL';
  name: string;
  high: string;
  low: string;
  varBid: string;
  pctChange: string;
  bid: string;
  ask: string;
  timestamp: string;
  create_date: string;
}

export interface AwesomeApiResponse {
  USDBRL: AwesomeApiQuote;
  EURBRL: AwesomeApiQuote;
  BTCBRL: AwesomeApiQuote;
}

export interface CurrencyRates {
  usd: number;
  eur: number;
  btc: number;
}