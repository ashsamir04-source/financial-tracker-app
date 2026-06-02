export const CURRENCIES = ['USD', 'SAR', 'EGP']

export const CURRENCY_SYMBOLS = {
  USD: '$',
  SAR: '﷼',
  EGP: 'E£',
}

export function fmt(usdAmount, currency, rates) {
  const rate = rates?.[currency] ?? 1
  const converted = usdAmount * rate
  const symbol = CURRENCY_SYMBOLS[currency] ?? currency + ' '
  return symbol + converted.toLocaleString('en-US', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })
}

export function toUSD(displayAmount, currency, rates) {
  const rate = rates?.[currency] ?? 1
  return displayAmount / rate
}
