import { Link, useLocation } from 'react-router-dom'
import { useLogout } from '../hooks/useLogout'
import { useAuthContext } from '../hooks/useAuthContext'

export default function Navbar() {
    const { logout } = useLogout()
    const { user } = useAuthContext()
    const location = useLocation()

    const isActive = (path) => {
        return location.pathname === path ? 'text-emerald-600 bg-emerald-50 font-semibold' : 'text-slate-600 hover:text-emerald-600 hover:bg-slate-50'
    }

    return (
        <nav className="sticky top-0 z-50 w-full glass border-b border-slate-200/60 mb-8">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center gap-2 group">
                        <div className="w-8 h-8 rounded-lg bg-emerald-600 flex items-center justify-center text-white font-bold text-xl shadow-lg shadow-emerald-500/30 group-hover:scale-105 transition-transform">
                            $
                        </div>
                        <span className="font-bold text-xl text-slate-800 tracking-tight group-hover:text-emerald-700 transition-colors">
                            Expense<span className="text-emerald-600">Tracker</span>.
                        </span>
                    </Link>

                    {/* Navigation Links */}
                    <div className="flex items-center gap-2 sm:gap-6">
                        {!user && (
                            <>
                                <Link to="/login" className="px-4 py-2 text-sm font-medium text-slate-600 hover:text-slate-900 transition-colors">
                                    Login
                                </Link>
                                <Link to="/signup" className="px-5 py-2.5 text-sm font-medium bg-emerald-600 text-white rounded-full shadow-lg shadow-emerald-500/20 hover:bg-emerald-700 hover:shadow-emerald-500/30 transition-all active:scale-95">
                                    Sign Up
                                </Link>
                            </>
                        )}

                        {user && (
                            <>
                                <div className="hidden sm:flex items-center gap-1 mr-4">
                                    <Link to="/" className={`px-4 py-2 rounded-lg text-sm transition-all ${isActive('/')}`}>
                                        Dashboard
                                    </Link>
                                    <Link to="/profile" className={`px-4 py-2 rounded-lg text-sm transition-all ${isActive('/profile')}`}>
                                        Profile
                                    </Link>
                                </div>

                                <div className="flex items-center gap-4 pl-4 border-l border-slate-200">
                                    <div className="text-right hidden sm:block">
                                        <p className="text-xs text-slate-400 font-medium">Signed in as</p>
                                        <p className="text-sm font-bold text-slate-700 leading-none">{user.displayName}</p>
                                    </div>
                                    <button
                                        onClick={logout}
                                        className="p-2 text-slate-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-all"
                                        title="Logout"
                                    >
                                        <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                                            <path fillRule="evenodd" d="M3 3a1 1 0 00-1 1v12a1 1 0 102 0V4a1 1 0 00-1-1zm10.293 9.293a1 1 0 001.414 1.414l3-3a1 1 0 000-1.414l-3-3a1 1 0 10-1.414 1.414L14.586 9H7a1 1 0 100 2h7.586l-1.293 1.293z" clipRule="evenodd" />
                                        </svg>
                                    </button>
                                </div>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    )
}
