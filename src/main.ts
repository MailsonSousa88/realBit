import { fetchCurrencyRates } from './api/currencyApi';
import type { CurrencyRates } from './types/currency';
import { formatCurrency } from './utils/formatCurrency';

const brlInput = document.querySelector<HTMLInputElement>('#brl');
const usdInput = document.querySelector<HTMLInputElement>('#usd');
const eurInput = document.querySelector<HTMLInputElement>('#eur');
const btcInput = document.querySelector<HTMLInputElement>('#btc');
const errorMessage = document.querySelector<HTMLElement>('#error-message');

if (!brlInput || !usdInput || !eurInput || !btcInput || !errorMessage) {
  throw new Error('Elementos da interface não foram encontrados.');
}

let rates: CurrencyRates | null = null;
let isLoadingRates = true;

function setError(message: string | null) {
  if (message) {
    errorMessage.textContent = message;
    errorMessage.hidden = false;
    return;
  }

  errorMessage.textContent = '';
  errorMessage.hidden = true;
}

function clearOutputs() {
  usdInput.value = '';
  eurInput.value = '';
  btcInput.value = '';
}

function showLoadingState() {
  setError('Carregando cotações...');
}

function parseBrlInput(value: string): number {
  const normalizedValue = value.replace(',', '.').trim();

  if (normalizedValue.length === 0) {
    return Number.NaN;
  }

  return Number(normalizedValue);
}

function updateOutputs() {
  if (isLoadingRates) {
    clearOutputs();
    return;
  }

  if (!rates) {
    clearOutputs();
    return;
  }

  const brlValue = parseBrlInput(brlInput.value);

  if (!Number.isFinite(brlValue) || brlValue <= 0) {
    clearOutputs();
    return;
  }

  usdInput.value = formatCurrency(brlValue / rates.usd, 'USD');
  eurInput.value = formatCurrency(brlValue / rates.eur, 'EUR');
  btcInput.value = formatCurrency(brlValue / rates.btc, 'BTC');
}

brlInput.addEventListener('input', updateOutputs);

async function initialize() {
  isLoadingRates = true;
  showLoadingState();

  try {
    rates = await fetchCurrencyRates();
    isLoadingRates = false;
    setError(null);
    updateOutputs();
  } catch (error) {
    console.error(error);
    isLoadingRates = false;
    rates = null;
    clearOutputs();
    setError('Não foi possível carregar as cotações agora. Verifique sua conexão e tente novamente.');
  }
}

void initialize();