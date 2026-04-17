import type { CurrencyCode } from '../types/currency';

const decimalFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 2,
  maximumFractionDigits: 2,
});

const bitcoinFormatter = new Intl.NumberFormat('en-US', {
  minimumFractionDigits: 6,
  maximumFractionDigits: 6,
});

export function formatCurrency(value: number, currency: CurrencyCode | 'BRL'): string {
  if (currency === 'BRL') {
    return new Intl.NumberFormat('pt-BR', {
      style: 'currency',
      currency: 'BRL',
    }).format(value);
  }

  if (currency === 'BTC') {
    return `₿ ${bitcoinFormatter.format(value)}`;
  }

  const symbol = currency === 'USD' ? '$' : '€';

  return `${symbol} ${decimalFormatter.format(value)}`;
}