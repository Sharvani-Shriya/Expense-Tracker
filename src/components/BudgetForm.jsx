import { useState, useEffect } from 'react'
import { useFirestore } from '../hooks/useFirestore'
import { formatCurrency } from '../utils/format'

export default function BudgetForm({ uid, currentBudget }) {
    const [amount, setAmount] = useState('')
    const [editMode, setEditMode] = useState(false)
    const { addDocument, updateDocument } = useFirestore('budgets')

    useEffect(() => {
        if (currentBudget) {
            setAmount(currentBudget.amount)
        }
    }, [currentBudget])

    const handleSubmit = (e) => {
        e.preventDefault()
        if (currentBudget) {
            updateDocument(currentBudget.id, { amount: Number(amount) })
        } else {
            addDocument({ uid, amount: Number(amount) })
        }
        setEditMode(false)
    }

    if (!editMode && currentBudget) {
        return (
            <div className="card p-4 flex justify-between items-center bg-gradient-to-r from-emerald-50 to-teal-50 border-emerald-100">
                <div>
                    <p className="text-xs font-bold text-emerald-600 uppercase tracking-wide">Monthly Budget</p>
                    <p className="text-xl font-bold text-slate-800">
                        {formatCurrency(currentBudget.amount)}
                    </p>
                </div>
                <button
                    onClick={() => setEditMode(true)}
                    className="text-slate-400 hover:text-emerald-600 p-2"
                    title="Edit Budget"
                >
                    ✏️
                </button>
            </div>
        )
    }

    return (
        <div className="card p-4 border border-emerald-200 bg-emerald-50/50">
            <h3 className="text-sm font-bold text-emerald-700 mb-2">{currentBudget ? 'Edit Monthly Budget' : 'Set Monthly Budget'}</h3>
            <form onSubmit={handleSubmit} className="flex gap-2">
                <input
                    type="number"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    placeholder="Limit (e.g. 2000)"
                    className="py-1 px-3 text-sm"
                    required
                />
                <button className="bg-emerald-600 text-white px-3 py-1 rounded-lg text-sm font-medium hover:bg-emerald-700">
                    Save
                </button>
                {editMode && (
                    <button
                        type="button"
                        onClick={() => setEditMode(false)}
                        className="text-slate-500 hover:text-slate-700 text-sm px-2"
                    >
                        Cancel
                    </button>
                )}
            </form>
        </div>
    )
}
