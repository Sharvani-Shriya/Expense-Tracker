import { useState, useEffect } from 'react'
import { useFirestore } from '../hooks/useFirestore'

export default function TransactionForm({ uid, transactionToEdit, cancelEdit }) {
    const [name, setName] = useState('')
    const [amount, setAmount] = useState('')
    const [date, setDate] = useState('')
    const [category, setCategory] = useState('')
    const [type, setType] = useState('expense') // 'expense' or 'income'

    const { addDocument, updateDocument, response } = useFirestore('transactions')

    const handleSubmit = (e) => {
        e.preventDefault()
        if (transactionToEdit) {
            updateDocument(transactionToEdit.id, {
                name,
                amount: Number(amount), // Ensure number
                date,
                category,
                type
            })
        } else {
            addDocument({
                uid,
                name,
                amount: Number(amount),
                date,
                category,
                type
            })
        }
    }

    useEffect(() => {
        if (response.success) {
            setName('')
            setAmount('')
            setDate('')
            setCategory('')
            setType('expense')
            if (transactionToEdit) {
                cancelEdit() // Clear edit state in parent
            }
        }
    }, [response.success, transactionToEdit, cancelEdit, setName, setAmount, setDate, setCategory, setType])

    // Populate form when transactionToEdit changes
    useEffect(() => {
        if (transactionToEdit) {
            setName(transactionToEdit.name)
            setAmount(transactionToEdit.amount)
            setDate(transactionToEdit.date)
            setCategory(transactionToEdit.category)
            setType(transactionToEdit.type || 'expense') // Default to expense if missing
        }
    }, [transactionToEdit, setName, setAmount, setDate, setCategory, setType])

    return (
        <div className="sticky top-24">
            <div className={`card p-6 border-t-4 ${type === 'income' ? 'border-t-emerald-500' : 'border-t-red-500'} transition-colors duration-300`}>
                <h3 className="text-lg font-bold mb-6 text-slate-800 flex items-center gap-2">
                    <span className={`w-8 h-8 rounded-lg flex items-center justify-center text-sm ${type === 'income' ? 'bg-emerald-100 text-emerald-600' : 'bg-red-100 text-red-600'}`}>
                        {transactionToEdit ? '✏️' : '+'}
                    </span>
                    {transactionToEdit ? 'Edit Transaction' : 'Add Transaction'}
                </h3>

                <form onSubmit={handleSubmit} className="space-y-4">

                    {/* Type Toggle */}
                    <div className="flex p-1 bg-slate-100 rounded-lg mb-4">
                        <button
                            type="button"
                            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === 'expense' ? 'bg-white text-red-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            onClick={() => setType('expense')}
                        >
                            Expense
                        </button>
                        <button
                            type="button"
                            className={`flex-1 py-1.5 text-sm font-medium rounded-md transition-all ${type === 'income' ? 'bg-white text-emerald-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                            onClick={() => setType('income')}
                        >
                            Income
                        </button>
                    </div>

                    <label className="block">
                        <span>Transaction name</span>
                        <input
                            type="text"
                            required
                            onChange={(e) => setName(e.target.value)}
                            value={name}
                            placeholder="e.g. Groceries"
                        />
                    </label>
                    <label className="block">
                        <span>Amount ($)</span>
                        <input
                            type="number"
                            required
                            onChange={(e) => setAmount(e.target.value)}
                            value={amount}
                            placeholder="0.00"
                        />
                    </label>
                    <label className="block">
                        <span>Date</span>
                        <input
                            type="date"
                            required
                            onChange={(e) => setDate(e.target.value)}
                            value={date}
                        />
                    </label>
                    <label className="block">
                        <span>Category</span>
                        <select
                            onChange={(e) => setCategory(e.target.value)}
                            value={category}
                            required
                        >
                            <option value="">Select a category</option>
                            {type === 'expense' && (
                                <>
                                    <option value="Food">Food 🍔</option>
                                    <option value="Transport">Transport 🚗</option>
                                    <option value="Shopping">Shopping 🛍️</option>
                                    <option value="Bills">Bills 💡</option>
                                    <option value="Entertainment">Entertainment 🎬</option>
                                    <option value="Other">Other 📦</option>
                                </>
                            )}
                            {type === 'income' && (
                                <>
                                    <option value="Salary">Salary 💰</option>
                                    <option value="Freelance">Freelance 💻</option>
                                    <option value="Investments">Investments 📈</option>
                                    <option value="Gift">Gift 🎁</option>
                                    <option value="Other">Other 📦</option>
                                </>
                            )}
                        </select>
                    </label>

                    <button className={`w-full text-white font-medium px-6 py-3 rounded-xl shadow-lg hover:shadow-xl active:scale-95 transition-all duration-200 mt-4 flex items-center justify-center gap-2 ${type === 'income' ? 'bg-emerald-600 hover:bg-emerald-700 shadow-emerald-500/20' : 'bg-red-600 hover:bg-red-700 shadow-red-500/20'}`}>
                        {transactionToEdit ? 'Update Transaction' : 'Add Transaction'}
                    </button>

                    {transactionToEdit && (
                        <button
                            type="button"
                            onClick={cancelEdit}
                            className="w-full text-slate-500 text-sm hover:text-slate-700 underline"
                        >
                            Cancel Edit
                        </button>
                    )}
                </form>
            </div>
        </div>
    )
}
