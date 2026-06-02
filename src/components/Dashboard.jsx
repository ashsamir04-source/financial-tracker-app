import { CATEGORIES, CATEGORY_COLORS } from '../constants/categories'
import { fmt } from '../utils/currency'
import styles from './Dashboard.module.css'

export default function Dashboard({ totalIncome, totalExpenses, balance, transactions, currency, rates }) {
  const expenses = transactions.filter(t => t.type === 'expense')

  const categoryTotals = CATEGORIES
    .map(cat => ({
      cat,
      total: expenses
        .filter(t => t.category === cat)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter(({ total }) => total > 0)

  return (
    <div className={styles.wrapper}>
      <div className={styles.grid}>
        <div className={`${styles.card} ${styles.income}`}>
          <span className={styles.label}>Total Income</span>
          <span className={styles.amount}>{fmt(totalIncome, currency, rates)}</span>
        </div>
        <div className={`${styles.card} ${styles.expenses}`}>
          <span className={styles.label}>Total Expenses</span>
          <span className={styles.amount}>{fmt(totalExpenses, currency, rates)}</span>
        </div>
        <div className={`${styles.card} ${styles.balance}`}>
          <span className={styles.label}>Remaining Balance</span>
          <span className={`${styles.amount} ${balance < 0 ? styles.negative : styles.positive}`}>
            {fmt(balance, currency, rates)}
          </span>
        </div>
      </div>

      {categoryTotals.length > 0 && (
        <div className={styles.breakdown}>
          <h3 className={styles.breakdownTitle}>Expenses by Category</h3>
          <div className={styles.categoryGrid}>
            {categoryTotals.map(({ cat, total }) => (
              <div key={cat} className={styles.categoryCard}>
                <div className={styles.categoryHeader}>
                  <span
                    className={styles.dot}
                    style={{ background: CATEGORY_COLORS[cat] }}
                  />
                  <span className={styles.categoryName}>
                    {cat.charAt(0).toUpperCase() + cat.slice(1)}
                  </span>
                </div>
                <span className={styles.categoryAmount}>
                  {fmt(total, currency, rates)}
                </span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
