import { useState, useEffect } from 'react'
import { loadTransactions, saveTransactions, loadCurrency, saveCurrency } from './utils/storage'
import { fetchRates, FALLBACK_RATES } from './utils/exchangeRate'
import { toUSD } from './utils/currency'
import Dashboard from './components/Dashboard'
import TransactionForm from './components/TransactionForm'
import TransactionList from './components/TransactionList'
import SpendingChart from './components/SpendingChart'
import CurrencySelector from './components/CurrencySelector'
import styles from './App.module.css'

export default function App() {
  const [transactions, setTransactions] = useState(() => loadTransactions())
  const [currency, setCurrency] = useState(() => loadCurrency())
  const [rates, setRates] = useState(FALLBACK_RATES)
  const [ratesStatus, setRatesStatus] = useState('loading')

  useEffect(() => {
    saveTransactions(transactions)
  }, [transactions])

  useEffect(() => {
    setRatesStatus('loading')
    fetchRates().then(r => {
      setRates(r)
      setRatesStatus('ready')
    }).catch(() => {
      setRatesStatus('error')
    })
  }, [])

  function handleCurrencyChange(newCurrency) {
    setCurrency(newCurrency)
    saveCurrency(newCurrency)
  }

  const totalIncome = transactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0)

  const totalExpenses = transactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0)

  const balance = totalIncome - totalExpenses

  function addTransaction(tx) {
    const amountInUSD = toUSD(tx.amount, currency, rates)
    setTransactions(prev => [{ ...tx, amount: amountInUSD }, ...prev])
  }

  function deleteTransaction(id) {
    setTransactions(prev => prev.filter(t => t.id !== id))
  }

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerLeft}>
          {/* App icon mark */}
          <div className={styles.headerIcon} aria-hidden="true">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none"
                 stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="12" y1="1" x2="12" y2="23" />
              <path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6" />
            </svg>
          </div>
          <h1>Budget <span>Tracker</span></h1>
        </div>
        <CurrencySelector
          currency={currency}
          ratesStatus={ratesStatus}
          onChange={handleCurrencyChange}
        />
      </header>

      <div className={styles.fullWidth}>
        <Dashboard
          totalIncome={totalIncome}
          totalExpenses={totalExpenses}
          balance={balance}
          transactions={transactions}
          currency={currency}
          rates={rates}
        />
      </div>

      <div className={styles.column}>
        <TransactionForm onAdd={addTransaction} currency={currency} />
        <SpendingChart transactions={transactions} currency={currency} rates={rates} />
      </div>

      <div className={styles.column}>
        <TransactionList
          transactions={transactions}
          onDelete={deleteTransaction}
          currency={currency}
          rates={rates}
        />
      </div>
    </div>
  )
}
