import { useState } from 'react'
import { CATEGORIES } from '../constants/categories'
import { CURRENCY_SYMBOLS } from '../utils/currency'
import styles from './TransactionForm.module.css'

const today = new Date().toISOString().split('T')[0]

const initialState = {
  description: '',
  amount: '',
  type: 'expense',
  category: 'food',
  date: today,
}

export default function TransactionForm({ onAdd, currency }) {
  const [form, setForm] = useState(initialState)
  const [amountError, setAmountError] = useState('')

  function handleChange(e) {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
    if (name === 'amount') setAmountError('')
  }

  function handleSubmit(e) {
    e.preventDefault()
    const amount = parseFloat(form.amount)
    if (!amount || amount <= 0) {
      setAmountError('Please enter a valid amount greater than 0.')
      return
    }
    onAdd({
      id: crypto.randomUUID(),
      type: form.type,
      amount,
      description: form.description.trim() || form.category,
      category: form.type === 'expense' ? form.category : '',
      date: form.date,
    })
    setForm({ ...initialState, date: form.date })
    setAmountError('')
  }

  const symbol = CURRENCY_SYMBOLS[currency] ?? currency

  return (
    <div className={styles.card}>
      <h2 className={styles.title}>Add Transaction</h2>
      <form onSubmit={handleSubmit} className={styles.form}>

        <div className={styles.typeRow}>
          <label className={`${styles.typeBtn} ${form.type === 'expense' ? styles.activeExpense : ''}`}>
            <input
              type="radio"
              name="type"
              value="expense"
              checked={form.type === 'expense'}
              onChange={handleChange}
            />
            Expense
          </label>
          <label className={`${styles.typeBtn} ${form.type === 'income' ? styles.activeIncome : ''}`}>
            <input
              type="radio"
              name="type"
              value="income"
              checked={form.type === 'income'}
              onChange={handleChange}
            />
            Income
          </label>
        </div>

        <label className={styles.label}>
          Description
          <input
            className={styles.input}
            type="text"
            name="description"
            value={form.description}
            onChange={handleChange}
            placeholder="e.g. Monthly rent"
            maxLength={80}
          />
        </label>

        <label className={styles.label}>
          Amount ({symbol})
          <input
            className={`${styles.input} ${amountError ? styles.inputError : ''}`}
            type="number"
            name="amount"
            value={form.amount}
            onChange={handleChange}
            placeholder="0.00"
            min="0.01"
            step="0.01"
          />
          {amountError && <span className={styles.errorMsg}>{amountError}</span>}
        </label>

        {form.type === 'expense' && (
          <label className={styles.label}>
            Category
            <select
              className={styles.input}
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat}>
                  {cat.charAt(0).toUpperCase() + cat.slice(1)}
                </option>
              ))}
            </select>
          </label>
        )}

        <label className={styles.label}>
          Date
          <input
            className={styles.input}
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
          />
        </label>

        <button className={styles.submitBtn} type="submit">
          Add {form.type === 'income' ? 'Income' : 'Expense'}
        </button>
      </form>
    </div>
  )
}
