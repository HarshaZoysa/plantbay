
/**
 * Currency configuration
 */
export const CURRENCY = {
  code: 'LKR',
  symbol: 'Rs.',
};

/**
 * Formats a number as currency in LKR
 * @param amount The amount to format
 * @param includeCurrency Whether to include the currency symbol
 * @returns Formatted currency string
 */
export const formatCurrency = (amount: number, includeCurrency = true): string => {
  return `${includeCurrency ? CURRENCY.symbol : ''} ${amount.toLocaleString('en-LK')}`;
};
