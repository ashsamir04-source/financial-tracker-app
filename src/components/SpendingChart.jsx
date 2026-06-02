import { PieChart, Pie, Cell, Tooltip, Legend, ResponsiveContainer } from 'recharts'
import { CATEGORIES, CATEGORY_COLORS } from '../constants/categories'
import { fmt } from '../utils/currency'
import styles from './SpendingChart.module.css'

export default function SpendingChart({ transactions, currency, rates }) {
  const expenses = transactions.filter(t => t.type === 'expense')

  const data = CATEGORIES
    .map(cat => ({
      name: cat.charAt(0).toUpperCase() + cat.slice(1),
      key: cat,
      value: expenses
        .filter(t => t.category === cat)
        .reduce((sum, t) => sum + t.amount, 0),
    }))
    .filter(d => d.value > 0)

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Spending by Category</h2>
      {data.length === 0 ? (
        <div className={styles.empty}>
          <div className={styles.emptyIcon} aria-hidden="true">
            {/* pie chart icon */}
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
              <path d="M21.21 15.89A10 10 0 1 1 8 2.83" />
              <path d="M22 12A10 10 0 0 0 12 2v10z" />
            </svg>
          </div>
          <p className={styles.emptyText}>No expenses to chart</p>
          <p className={styles.emptyHint}>Add some expenses and your spending breakdown will appear here.</p>
        </div>
      ) : (
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={data}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={105}
              innerRadius={50}
              paddingAngle={2}
            >
              {data.map(entry => (
                <Cell key={entry.key} fill={CATEGORY_COLORS[entry.key]} />
              ))}
            </Pie>
            <Tooltip
              formatter={(value) => [fmt(value, currency, rates), 'Amount']}
              contentStyle={{
                borderRadius: '10px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 4px 12px rgba(0,0,0,0.08)',
                fontSize: '0.875rem',
              }}
            />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: '0.8rem', paddingTop: '8px' }}
            />
          </PieChart>
        </ResponsiveContainer>
      )}
    </div>
  )
}
