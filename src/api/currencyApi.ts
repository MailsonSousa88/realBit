import type { AwesomeApiResponse, CurrencyRates } from '../types/currency';

const CURRENCY_API_URL = 'https://economia.awesomeapi.com.br/json/last/USD-BRL,EUR-BRL,BTC-BRL';

function parseRate(value: string | undefined, currencyLabel: string): number {
  const rate = Number(value);

  if (!Number.isFinite(rate) || rate <= 0) {
    throw new Error(`Resposta inválida para ${currencyLabel}.`);
  }

  return rate;
}

export async function fetchCurrencyRates(): Promise<CurrencyRates> {
  const response = await fetch(CURRENCY_API_URL);

  if (!response.ok) {
    throw new Error('A API de cotações está fora do ar no momento.');
  }

  const data = (await response.json()) as Partial<AwesomeApiResponse>;

  return {
    usd: parseRate(data.USDBRL?.bid, 'USD'),
    eur: parseRate(data.EURBRL?.bid, 'EUR'),
    btc: parseRate(data.BTCBRL?.bid, 'BTC'),
  };
}