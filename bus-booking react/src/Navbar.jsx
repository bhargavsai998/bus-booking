
import { Link } from 'react-router-dom'

export default function Navbar() {
  return (
    <nav className="bg-blue-700 text-white shadow-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">

        {/* Logo */}
        <Link to="/" className="text-2xl font-bold">
          Bus<span className="text-yellow-400">Go</span>
        </Link>

        {/* Navigation Links */}
        <div className="hidden items-center gap-6 md:flex">
          <Link to="/" className="transition hover:text-yellow-300">
            Home
          </Link>

          <Link to="/buses" className="transition hover:text-yellow-300">
            Search Buses
          </Link>

          <Link to="/mybooking" className="transition hover:text-yellow-300">
            My Bookings
          </Link>

          <Link to="/login" className="transition hover:text-yellow-300">
            Login
          </Link>
        </div>

        {/* Register Button */}
        <Link
          to="/register"
          className="rounded-lg bg-yellow-400 px-4 py-2 font-semibold text-blue-900 transition hover:bg-yellow-300"
        >
          Register
        </Link>

      </div>
    </nav>
  )
}
