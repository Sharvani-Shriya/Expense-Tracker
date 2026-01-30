import { useAuthContext } from '../hooks/useAuthContext'
import { useCollection } from '../hooks/useCollection'

export default function Profile() {
    const { user } = useAuthContext()
    const { documents: transactions } = useCollection(
        'transactions',
        ['uid', '==', user.uid],
        null // Sort client-side
    )

    // Calculate Monthly Stats
    const getMonthlyStats = () => {
        if (!transactions) return []

        const stats = {}

        transactions.forEach(t => {
            // Assuming t.date is YYYY-MM-DD string.
            const date = new Date(t.date)
            // Use local date for month formatting to avoid timezone offset shifts
            // or simply parse split if strict visual date needed. 
            // Here standarized formatting is fine.
            const monthYear = date.toLocaleString('default', { month: 'long', year: 'numeric' })

            if (!stats[monthYear]) {
                stats[monthYear] = {
                    total: 0,
                    count: 0,
                    categories: {}
                }
            }

            const amount = Number(t.amount)
            stats[monthYear].total += amount
            stats[monthYear].count += 1

            // Category Accumulation
            const cat = t.category || 'Other'
            if (!stats[monthYear].categories[cat]) {
                stats[monthYear].categories[cat] = 0
            }
            stats[monthYear].categories[cat] += amount
        })

        // Sort months descending
        const sortedKeys = Object.keys(stats).sort((a, b) => {
            return new Date(b) - new Date(a)
        })

        return sortedKeys.map(key => ({
            period: key,
            ...stats[key]
        }))
    }

    const monthlyStats = getMonthlyStats()

    const totalSpent = transactions
        ? transactions.reduce((acc, curr) => acc + Number(curr.amount), 0)
        : 0

    return (
        <div className="max-w-5xl mx-auto p-6">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">

                {/* User Profile Card */}
                <div className="md:col-span-1">
                    <div className="card p-8 flex flex-col items-center text-center sticky top-24">
                        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-white text-3xl font-bold mb-4 shadow-lg shadow-emerald-500/30">
                            {user.displayName ? user.displayName[0].toUpperCase() : 'U'}
                        </div>
                        <h2 className="text-xl font-bold text-slate-800">{user.displayName}</h2>
                        <p className="text-slate-500 text-sm mb-6">{user.email}</p>

                        <div className="w-full pt-6 border-t border-slate-100 grid grid-cols-2 gap-4">
                            <div className="text-center">
                                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Transactions</p>
                                <p className="text-lg font-bold text-slate-700">{transactions ? transactions.length : 0}</p>
                            </div>
                            <div className="text-center">
                                <p className="text-xs text-slate-400 uppercase font-bold tracking-wider">Total Spent</p>
                                <p className="text-lg font-bold text-emerald-600">
                                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(totalSpent)}
                                </p>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Expenses History */}
                <div className="md:col-span-2">
                    <h3 className="text-2xl font-bold text-slate-800 mb-6 flex items-center gap-2">
                        <span className="w-1 h-8 rounded-full bg-emerald-500 block"></span>
                        Monthly History
                    </h3>

                    {!transactions && <div className="text-center py-12 text-slate-400">Loading history...</div>}

                    {transactions && monthlyStats.length === 0 && (
                        <div className="card p-12 text-center">
                            <p className="text-slate-500 mb-2">No transaction history found.</p>
                        </div>
                    )}

                    <div className="space-y-4">
                        {monthlyStats.map((stat, index) => (
                            <div key={index} className="card p-6 hover:border-emerald-200 transition-all group">
                                <div className="flex items-center justify-between mb-4">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-full bg-emerald-50 flex items-center justify-center text-emerald-600 group-hover:bg-emerald-600 group-hover:text-white transition-colors">
                                            <span className="font-bold text-lg">{stat.period.split(' ')[0].substring(0, 3)}</span>
                                        </div>
                                        <div>
                                            <h4 className="text-lg font-bold text-slate-700">{stat.period}</h4>
                                            <p className="text-sm text-slate-400">{stat.count} transactions</p>
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="text-xl font-bold text-slate-800">
                                            {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(stat.total)}
                                        </p>
                                    </div>
                                </div>

                                {/* Category Breakdown */}
                                <div className="w-full pt-4 border-t border-slate-100/60">
                                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-3">Spending by Category</p>
                                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                                        {Object.entries(stat.categories).sort(([, a], [, b]) => b - a).map(([cat, amount]) => (
                                            <div key={cat} className="flex flex-col bg-slate-50 p-2 rounded-lg">
                                                <span className="text-xs text-slate-500 font-medium">{cat}</span>
                                                <span className="text-sm font-bold text-slate-700">
                                                    {new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(amount)}
                                                </span>
                                            </div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

            </div>
        </div>
    )
}
