

import { useState } from 'react'
import { Link, useNavigate, useLocation } from 'react-router-dom'
import API from './services/api'

export default function Login1() {
    const navigate = useNavigate()
    const location = useLocation()

    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false)
    const [loading, setLoading] = useState(false)

    // Booking details passed from the previous page
    const bookingData = location.state

    async function handleLogin(e) {
        e.preventDefault()
        setLoading(true)

        try {
            const response = await API.post('login/', {
                email: email.trim(),
                password: password
            })
            // Save JWT tokens
            localStorage.setItem('access', response.data.access)
            localStorage.setItem('refresh', response.data.refresh)
            // Check whether token is saved
            console.log('Access token:', localStorage.getItem('access'))
            console.log('Login response:', response.data)
            alert('Login successful!')

            // Return to the requested page
            const returnTo = location.state?.returnTo
            const returnData = location.state?.bookingData
            if (returnTo) {
                navigate(returnTo, {
                    state: returnData,
                    replace: true
                })
            } else if (bookingData?.bus) {
                navigate('/seats', {
                    state: bookingData,
                    replace: true
                })
            } else {
                navigate('/', { replace: true })
            }
        } catch (error) {
            console.log('Login Error:', error.response?.data)

            alert(
                error.response?.data?.detail ||
                'Invalid email or password.'
            )
        } finally {
            setLoading(false)
        }
    }

    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-100 px-4 py-10">

            <div className="grid w-full max-w-5xl overflow-hidden rounded-2xl bg-white shadow-xl md:grid-cols-2">

                {/* Left Section */}
                <div className="hidden flex-col justify-center bg-gradient-to-br from-blue-800 to-blue-500 p-10 text-white md:flex">

                    <h1 className="text-4xl font-extrabold">
                        Welcome to BusGo
                    </h1>

                    <p className="mt-5 leading-7 text-blue-100">
                        Book your bus tickets easily, select your favourite
                        seats, and manage all your journeys in one place.
                    </p>

                    <div className="mt-10 text-7xl">🚌</div>

                    <p className="mt-6 text-sm text-blue-100">
                        Travel smarter. Travel comfortably.
                    </p>
                </div>

                {/* Login Form */}
                <div className="p-6 sm:p-10">

                    <Link to="/" className="text-xl font-bold text-blue-700">
                        Bus<span className="text-orange-500">Go</span>
                    </Link>

                    <h2 className="mt-8 text-3xl font-bold text-slate-800">
                        Login
                    </h2>

                    <p className="mt-2 text-slate-500">
                        Enter your details to continue.
                    </p>

                    <form onSubmit={handleLogin} className="mt-8 space-y-5">

                        {/* Email */}
                        <div>
                            <label
                                htmlFor="email"
                                className="mb-2 block font-semibold text-slate-700"
                            >
                                Email Address
                            </label>

                            <input
                                id="email"
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Enter your email"
                                autoComplete="email"
                                required
                                className="w-full rounded-lg border border-slate-300 px-4 py-3 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                            />
                        </div>

                        {/* Password */}
                        <div>
                            <label
                                htmlFor="password"
                                className="mb-2 block font-semibold text-slate-700"
                            >
                                Password
                            </label>

                            <div className="relative">
                                <input
                                    id="password"
                                    type={showPassword ? 'text' : 'password'}
                                    value={password}
                                    onChange={(e) => setPassword(e.target.value)}
                                    placeholder="Enter your password"
                                    autoComplete="current-password"
                                    required
                                    className="w-full rounded-lg border border-slate-300 px-4 py-3 pr-20 outline-none transition focus:border-blue-600 focus:ring-2 focus:ring-blue-100"
                                />

                                <button
                                    type="button"
                                    onClick={() => setShowPassword(!showPassword)}
                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-blue-600"
                                >
                                    {showPassword ? 'Hide' : 'Show'}
                                </button>
                            </div>
                        </div>

                        {/* Remember Me */}
                        <div className="flex items-center justify-between gap-3 text-sm">

                            <label className="flex items-center gap-2 text-slate-600">
                                <input
                                    type="checkbox"
                                    className="accent-blue-600"
                                />
                                Remember me
                            </label>

                            <Link
                                to="/forgot-password"
                                className="font-semibold text-blue-600 hover:underline"
                            >
                                Forgot password?
                            </Link>
                        </div>

                        {/* Submit */}
                        <button
                            type="submit"
                            disabled={loading}
                            className="w-full rounded-lg bg-blue-600 py-3 font-bold text-white transition hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                            {loading ? 'Logging in...' : 'Login'}
                        </button>

                    </form>

                    <p className="mt-6 text-center text-sm text-slate-600">
                        Don't have an account?{' '}
                        <Link
                            to="/register"
                            className="font-bold text-blue-600 hover:underline"
                        >
                            Register
                        </Link>
                    </p>

                    <p className="mt-8 text-center text-xs text-slate-400">
                        © {new Date().getFullYear()} BusGo. All rights reserved.
                    </p>

                </div>
            </div>
        </div>
    )
}
