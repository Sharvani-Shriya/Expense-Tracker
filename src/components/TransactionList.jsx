import { useFirestore } from '../hooks/useFirestore'
import { formatCurrency } from '../utils/format'

export default function TransactionList({ transactions, onEdit }) {
    const { deleteDocument } = useFirestore('transactions')

    // Refined Category Colors (Subtler)
    const categoryStyles = {
        // Expense
        Food: 'bg-red-50 text-red-600 border-red-100',
        Transport: 'bg-blue-50 text-blue-600 border-blue-100',
        Shopping: 'bg-purple-50 text-purple-600 border-purple-100',
        Bills: 'bg-yellow-50 text-yellow-600 border-yellow-100',
        Entertainment: 'bg-pink-50 text-pink-600 border-pink-100',
        Other: 'bg-slate-50 text-slate-600 border-slate-100',
        // Income
        Salary: 'bg-emerald-50 text-emerald-600 border-emerald-100',
        Freelance: 'bg-teal-50 text-teal-600 border-teal-100',
        Investments: 'bg-cyan-50 text-cyan-600 border-cyan-100',
        Gift: 'bg-indigo-50 text-indigo-600 border-indigo-100',
    }

    const categoryIcons = {
        Food: '🍔',
        Transport: '🚗',
        Shopping: '🛍️',
        Bills: '💡',
        Entertainment: '🎬',
        Other: '📦',
        Salary: '💰',
        Freelance: '💻',
        Investments: '📈',
        Gift: '🎁',
    }

    return (
        <ul className="space-y-3">
            {transactions.map((transaction) => {
                const isIncome = transaction.type === 'income'
                return (
                    <li
                        key={transaction.id}
                        className={`group relative bg-white rounded-xl p-4 flex items-center justify-between border shadow-sm hover:shadow-md transition-all duration-200 ${isIncome ? 'border-l-4 border-l-emerald-400 border-slate-100' : 'border-l-4 border-l-red-400 border-slate-100'}`}
                    >
                        <div className="flex items-center gap-4">
                            {/* Icon Box */}
                            <div className={`w-12 h-12 rounded-full flex items-center justify-center text-xl border ${categoryStyles[transaction.category] || 'bg-slate-50 border-slate-100'}`}>
                                {categoryIcons[transaction.category] || (isIncome ? '💰' : '📄')}
                            </div>

                            <div>
                                <p className="font-bold text-slate-800 text-base">{transaction.name}</p>
                                <p className="text-slate-400 text-xs font-medium uppercase tracking-wide mt-0.5">{transaction.date} • {transaction.category}</p>
                            </div>
                        </div>

                        <div className="flex items-center gap-4">
                            <p className={`text-lg font-bold ${isIncome ? 'text-emerald-600' : 'text-slate-700'}`}>
                                {isIncome ? '+' : '-'}{formatCurrency(transaction.amount)}
                            </p>

                            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                <button
                                    className="w-8 h-8 flex items-center justify-center rounded-full text-slate-300 hover:bg-slate-100 hover:text-emerald-600 transition-colors"
                                    onClick={() => onEdit(transaction)}
                                    title="Edit transaction"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15.232 5.232l3.536 3.536m-2.036-5.036a2.5 2.5 0 113.536 3.536L6.5 21.036H3v-3.572L16.732 3.732z" />
                                    </svg>
                                </button>
                                <button
                                    className="w-8 h-8 flex items-center justify-center rounded-full text-slate-300 hover:bg-red-50 hover:text-red-500 transition-colors"
                                    onClick={() => deleteDocument(transaction.id)}
                                    title="Delete transaction"
                                >
                                    <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                                    </svg>
                                </button>
                            </div>
                        </div>
                    </li>
                )
            })}
        </ul>
    )
}
