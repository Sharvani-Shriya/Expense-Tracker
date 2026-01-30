import { useState } from 'react'

export default function FilterBar({ currentFilter, changeFilter, onDateChange, onSortChange }) {
    const [showFilters, setShowFilters] = useState(false)

    const categories = ['All', 'Income', 'Expense', 'Food', 'Transport', 'Shopping', 'Bills', 'Entertainment', 'Other']
    const sortOptions = [
        { value: 'date-desc', label: 'Newest First' },
        { value: 'date-asc', label: 'Oldest First' },
        { value: 'amount-desc', label: 'Highest Amount' },
        { value: 'amount-asc', label: 'Lowest Amount' },
    ]

    return (
        <div className="bg-white p-4 rounded-xl border border-slate-200 shadow-sm mb-6">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">

                {/* Category Pills */}
                <div className="flex flex-wrap gap-2">
                    {categories.slice(0, 3).map((f) => (
                        <button
                            key={f}
                            onClick={() => changeFilter(f)}
                            className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${currentFilter === f ? 'bg-emerald-600 text-white shadow-md shadow-emerald-500/20' : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 bg-slate-50'}`}
                        >
                            {f}
                        </button>
                    ))}
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="px-3 py-1.5 text-xs font-medium rounded-lg text-emerald-600 hover:bg-emerald-50 flex items-center gap-1"
                    >
                        More Filters {showFilters ? '▲' : '▼'}
                    </button>
                </div>

                {/* Sort Select */}
                <select
                    onChange={(e) => onSortChange(e.target.value)}
                    className="w-full md:w-auto px-3 py-1.5 text-xs rounded-lg border-slate-200 bg-slate-50"
                >
                    {sortOptions.map(opt => (
                        <option key={opt.value} value={opt.value}>{opt.label}</option>
                    ))}
                </select>
            </div>

            {/* Expanded Filters */}
            {showFilters && (
                <div className="mt-4 pt-4 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-4 animate-fadeIn">
                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-2">Categories</p>
                        <div className="flex flex-wrap gap-2">
                            {categories.slice(3).map((f) => (
                                <button
                                    key={f}
                                    onClick={() => changeFilter(f)}
                                    className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-all ${currentFilter === f ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-600 hover:bg-slate-100 bg-slate-50'}`}
                                >
                                    {f}
                                </button>
                            ))}
                        </div>
                    </div>

                    <div>
                        <p className="text-xs font-bold text-slate-500 uppercase mb-2">Date Range</p>
                        <div className="flex gap-2">
                            <input
                                type="date"
                                onChange={(e) => onDateChange('start', e.target.value)}
                                className="p-1.5 text-xs border rounded-lg bg-slate-50"
                            />
                            <span className="text-slate-400 self-center">-</span>
                            <input
                                type="date"
                                onChange={(e) => onDateChange('end', e.target.value)}
                                className="p-1.5 text-xs border rounded-lg bg-slate-50"
                            />
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
