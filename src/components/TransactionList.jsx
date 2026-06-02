import { CATEGORY_COLORS } from '../constants/categories'
import { fmt } from '../utils/currency'
import styles from './TransactionList.module.css'

/** Format ISO date string (YYYY-MM-DD) into a human-friendly form, e.g. "1 Jun 2026" */
function formatDate(isoDate) {
  if (!isoDate) return ''
  const [year, month, day] = isoDate.split('-').map(Number)
  return new Date(year, month - 1, day).toLocaleDateString('en-GB', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })
}

export default function TransactionList({ transactions, onDelete, currency, rates }) {
  const sorted = transactions
    .slice()
    .sort((a, b) => b.date.localeCompare(a.date))

  return (
    <div className={styles.card}>
      <div className={styles.titleRow}>
        <h2 className={styles.title}>Transactions</h2>
        {sorted.length > 0 && (
          <span className={styles.count}>{sorted.length}</span>
        )}
      </div>

      {sorted.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon} aria-hidden="true">
            {/* receipt / ledger icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
              <polyline points="14 2 14 8 20 8" />
              <line x1="16" y1="13" x2="8" y2="13" />
              <line x1="16" y1="17" x2="8" y2="17" />
              <polyline points="10 9 9 9 8 9" />
            </svg>
          </div>
          <p className={styles.emptyText}>No transactions yet</p>
          <p className={styles.emptyHint}>Add your first income or expense using the form.</p>
        </div>
      ) : (
        <ul className={styles.list}>
          {sorted.map(tx => (
            <li key={tx.id} className={styles.item}>
              <div
                className={styles.categoryDot}
                style={{ background: tx.type === 'income' ? 'var(--color-income-border)' : CATEGORY_COLORS[tx.category] }}
                aria-hidden="true"
              />
              <div className={styles.info}>
                <span className={styles.description}>{tx.description}</span>
                <span className={styles.meta}>
                  {tx.type === 'income'
                    ? 'Income'
                    : tx.category.charAt(0).toUpperCase() + tx.category.slice(1)}
                  {' · '}
                  {formatDate(tx.date)}
                </span>
              </div>
              <span
                className={`${styles.amount} ${tx.type === 'income' ? styles.incomeAmt : styles.expenseAmt}`}
                aria-label={`${tx.type === 'income' ? 'Income' : 'Expense'} ${fmt(tx.amount, currency, rates)}`}
              >
                {tx.type === 'income' ? '+' : '-'}{fmt(tx.amount, currency, rates)}
              </span>
              <button
                className={styles.deleteBtn}
                type="button"
                onClick={() => onDelete(tx.id)}
                aria-label={`Delete transaction: ${tx.description}`}
              >
                {/* trash icon */}
                <svg width="15" height="15" viewBox="0 0 24 24" fill="none"
                     stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"
                     aria-hidden="true">
                  <polyline points="3 6 5 6 21 6" />
                  <path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6" />
                  <path d="M10 11v6" />
                  <path d="M14 11v6" />
                  <path d="M9 6V4a1 1 0 0 1 1-1h4a1 1 0 0 1 1 1v2" />
                </svg>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
