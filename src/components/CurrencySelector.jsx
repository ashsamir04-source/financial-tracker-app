import { CURRENCIES, CURRENCY_SYMBOLS } from '../utils/currency'
import styles from './CurrencySelector.module.css'

export default function CurrencySelector({ currency, ratesStatus, onChange }) {
  return (
    <div className={styles.wrapper}>
      <select
        className={styles.select}
        value={currency}
        onChange={e => onChange(e.target.value)}
        aria-label="Select currency"
      >
        {CURRENCIES.map(c => (
          <option key={c} value={c}>
            {CURRENCY_SYMBOLS[c]} {c}
          </option>
        ))}
      </select>
      {ratesStatus === 'loading' && <span className={styles.status}>fetching rates…</span>}
      {ratesStatus === 'error'   && <span className={`${styles.status} ${styles.error}`}>offline rates</span>}
    </div>
  )
}
