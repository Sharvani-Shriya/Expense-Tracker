import { useState, useMemo } from 'react'
import { useAuthContext } from '../hooks/useAuthContext'
import { useCollection } from '../hooks/useCollection'
import { formatCurrency } from '../utils/format'

// components
import TransactionForm from '../components/TransactionForm'
import TransactionList from '../components/TransactionList'
import TransactionChart from '../components/TransactionChart'
import FilterBar from '../components/FilterBar'
import BudgetForm from '../components/BudgetForm'

export default function Home() {
    const { user } = useAuthContext()
    const { documents, error } = useCollection(
        'transactions',
        ['uid', '==', user.uid],
        null
    )
    const { documents: budgets } = useCollection(
        'budgets',
        ['uid', '==', user.uid],
        null
    )

    const currentBudget = budgets && budgets.length > 0 ? budgets[0] : null

    const [filter, setFilter] = useState('All')
    const [dateRange, setDateRange] = useState({ start: '', end: '' })
    const [sortConfig, setSortConfig] = useState('date-desc')
    const [transactionToEdit, setTransactionToEdit] = useState(null)

    const changeFilter = (newFilter) => {
        setFilter(newFilter)
    }

    const handleDateChange = (type, value) => {
        setDateRange(prev => ({ ...prev, [type]: value }))
    }

    const handleSortChange = (value) => {
        setSortConfig(value)
    }

    // Memoize Filtered & Sorted Logic
    const sortedDocuments = useMemo(() => {
        if (!documents) return null

        // 1. Filter by Category / Type
        let filtered = documents.filter(document => {
            switch (filter) {
                case 'All':
                    return true
                case 'Income':
                    return document.type === 'income'
                case 'Expense':
                    return document.type === 'expense' || document.type === undefined
                default:
                    return document.category === filter
            }
        })

        // 2. Filter by Date Range
        if (dateRange.start || dateRange.end) {
            filtered = filtered.filter(doc => {
                const docDate = new Date(doc.date)
                const start = dateRange.start ? new Date(dateRange.start) : null
                const end = dateRange.end ? new Date(dateRange.end) : null

                if (start && docDate < start) return false
                if (end && docDate > end) return false
                return true
            })
        }

        // 3. Sort
        return filtered.sort((a, b) => {
            const dateA = new Date(a.date)
            const dateB = new Date(b.date)
            const amountA = Number(a.amount)
            const amountB = Number(b.amount)

            switch (sortConfig) {
                case 'date-desc':
                    return dateB - dateA
                case 'date-asc':
                    return dateA - dateB
                case 'amount-desc':
                    return amountB - amountA
                case 'amount-asc':
                    return amountA - amountB
                default:
                    return 0
            }
        })
    }, [documents, filter, dateRange, sortConfig])

    // Memoize Stats Calculation
    const stats = useMemo(() => {
        const totalIncome = documents
            ? documents.filter(t => t.type === 'income').reduce((acc, curr) => acc + Number(curr.amount), 0)
            : 0

        const totalExpenses = documents
            ? documents.filter(t => t.type !== 'income').reduce((acc, curr) => acc + Number(curr.amount), 0)
            : 0

        const balance = totalIncome - totalExpenses

        // Budget Progress (Current Month)
        const now = new Date()
        const currentMonthPrefix = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}`

        const monthlyExpenses = documents
            ? documents.filter(t => {
                return t.type !== 'income' && t.date.startsWith(currentMonthPrefix)
            }).reduce((acc, curr) => acc + Number(curr.amount), 0)
            : 0

        return { totalIncome, totalExpenses, balance, monthlyExpenses }
    }, [documents])

    const budgetLimit = currentBudget ? currentBudget.amount : 0
    const budgetPercentage = budgetLimit > 0 ? (stats.monthlyExpenses / budgetLimit) * 100 : 0
    const isOverBudget = stats.monthlyExpenses > budgetLimit

    const cancelEdit = () => {
        setTransactionToEdit(null)
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                <div className="lg:col-span-2">

                    <h2 className="text-2xl font-bold text-slate-800 mb-6">Your Transactions</h2>

                    <FilterBar
                        currentFilter={filter}
                        changeFilter={changeFilter}
                        onDateChange={handleDateChange}
                        onSortChange={handleSortChange}
                    />

                    {/* Stats Grid */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        {/* Balance Card */}
                        <div className="bg-gradient-to-br from-emerald-600 to-teal-600 text-white p-6 rounded-2xl shadow-xl shadow-emerald-900/20 flex flex-col justify-between relative overflow-hidden">
                            <div className="absolute top-0 right-0 w-32 h-32 bg-white/10 rounded-full blur-2xl -translate-y-10 translate-x-10"></div>
                            <div className="relative z-10">
                                <p className="text-emerald-50 text-xs font-bold uppercase tracking-widest mb-1">Total Balance</p>
                                <h3 className="text-3xl font-bold tracking-tight">
                                    {formatCurrency(stats.balance)}
                                </h3>
                            </div>
                        </div>

                        {/* Income Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                            <div>
                                <p className="text-emerald-600 text-xs font-bold uppercase tracking-widest mb-1">Total Income</p>
                                <h3 className="text-2xl font-bold tracking-tight text-emerald-600">
                                    +{formatCurrency(stats.totalIncome)}
                                </h3>
                            </div>
                        </div>

                        {/* Expense Card */}
                        <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex flex-col justify-between">
                            <div>
                                <p className="text-red-500 text-xs font-bold uppercase tracking-widest mb-1">Total Expenses</p>
                                <h3 className="text-2xl font-bold tracking-tight text-red-500">
                                    -{formatCurrency(stats.totalExpenses)}
                                </h3>
                            </div>
                        </div>
                    </div>

                    {/* Budget Widget */}
                    {budgetLimit > 0 && (
                        <div className="mb-8 p-6 bg-white rounded-2xl border border-slate-100 shadow-sm relative overflow-hidden">
                            <div className="flex justify-between items-end mb-2 relative z-10">
                                <div>
                                    <p className="text-xs font-bold text-slate-500 uppercase tracking-wide">
                                        Monthly Budget ({new Date().toLocaleString('default', { month: 'long' })})
                                    </p>
                                    <p className="text-lg font-bold text-slate-800">
                                        {Math.round(budgetPercentage)}% Used
                                        <span className="text-sm font-normal text-slate-400 ml-2">
                                            ({formatCurrency(stats.monthlyExpenses)} / {formatCurrency(budgetLimit)})
                                        </span>
                                    </p>
                                    <p className="text-xs text-slate-400 mt-1">
                                        Remaining: {formatCurrency(Math.max(0, budgetLimit - stats.monthlyExpenses))}
                                    </p>
                                </div>
                                {isOverBudget && (
                                    <span className="text-xs font-bold text-red-500 bg-red-50 px-2 py-1 rounded">Over Budget!</span>
                                )}
                            </div>
                            <div className="w-full bg-slate-100 rounded-full h-3 relative z-10">
                                <div
                                    className={`h-3 rounded-full transition-all duration-500 ${isOverBudget ? 'bg-red-500' : 'bg-emerald-500'}`}
                                    style={{ width: `${Math.min(budgetPercentage, 100)}%` }}
                                ></div>
                            </div>
                        </div>
                    )}

                    {error && <p className="text-red-500 bg-red-50 p-4 rounded-lg border border-red-100 mb-4">{error}</p>}

                    {!documents && (
                        <div className="card p-12 text-center animate-pulse">
                            <div className="h-4 bg-slate-200 rounded w-1/4 mx-auto mb-4"></div>
                            <div className="h-4 bg-slate-200 rounded w-1/2 mx-auto"></div>
                        </div>
                    )}

                    {sortedDocuments && <TransactionList transactions={sortedDocuments} onEdit={setTransactionToEdit} />}

                    {sortedDocuments && sortedDocuments.length === 0 && (
                        <div className="card p-16 text-center border-dashed border-2 border-slate-200 shadow-none bg-slate-50/50">
                            <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-300">
                                <svg xmlns="http://www.w3.org/2000/svg" className="h-8 w-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2" />
                                </svg>
                            </div>
                            <p className="text-slate-500 font-medium">No transactions found.</p>
                            <p className="text-slate-400 text-sm mt-1">Try changing the filter or add a new entry.</p>
                        </div>
                    )}
                </div>
                <div className="lg:col-span-1 space-y-6">
                    <BudgetForm uid={user.uid} currentBudget={currentBudget} />
                    <TransactionForm
                        uid={user.uid}
                        transactionToEdit={transactionToEdit}
                        cancelEdit={cancelEdit}
                    />
                </div>
            </div>
        </div>
    )
}
