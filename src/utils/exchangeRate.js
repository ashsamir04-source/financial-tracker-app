export const FALLBACK_RATES = { USD: 1, SAR: 3.75, EGP: 50.5 }

export async function fetchRates() {
  try {
    const res = await fetch('https://api.exchangerate-api.com/v4/latest/USD')
    if (!res.ok) throw new Error('bad response')
    const data = await res.json()
    return {
      USD: 1,
      SAR: data.rates.SAR ?? FALLBACK_RATES.SAR,
      EGP: data.rates.EGP ?? FALLBACK_RATES.EGP,
    }
  } catch {
    return FALLBACK_RATES
  }
}
