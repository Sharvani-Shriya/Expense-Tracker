import { useState } from 'react'
import { useLogin } from '../hooks/useLogin'

export default function Login() {
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const { login, error, isPending } = useLogin()

    const handleSubmit = (e) => {
        e.preventDefault()
        login(email, password)
    }

    return (
        <div className="flex justify-center items-center min-h-[80vh]">
            <form onSubmit={handleSubmit} className="card p-10 w-full max-w-sm border-t-4 border-t-emerald-500">
                <h2 className="text-3xl font-bold mb-8 text-slate-800 text-center">Welcome Back</h2>

                <label className="block mb-6">
                    <span>Email</span>
                    <input
                        type="email"
                        onChange={(e) => setEmail(e.target.value)}
                        value={email}
                        required
                    />
                </label>

                <label className="block mb-8">
                    <span>Password</span>
                    <input
                        type="password"
                        onChange={(e) => setPassword(e.target.value)}
                        value={password}
                        required
                    />
                </label>

                {!isPending && (
                    <button className="w-full btn-primary">
                        Login
                    </button>
                )}
                {isPending && (
                    <button className="w-full btn-secondary cursor-not-allowed opacity-70" disabled>
                        loading...
                    </button>
                )}

                {error && <div className="mt-6 p-4 text-sm text-red-600 bg-red-50 border border-red-100 rounded-lg text-center">{error}</div>}
            </form>
        </div>
    )
}
