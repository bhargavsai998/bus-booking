
import { useState } from 'react'
import { Link } from 'react-router-dom'

export default function Home() {
  const [from, setFrom] = useState('Hyderabad')
  const [to, setTo] = useState('Khammam')
  const [date, setDate] = useState('')

  const cities = [
    'Hyderabad',
    'Khammam',
    'Vijayawada',
    'Warangal',
    'Visakhapatnam',
    'Bangalore',
    'Chennai',
  ]

  function handleSearch(e) {
    e.preventDefault()

    if (from === to) {
      alert('Please select different locations')
      return
    }

    if (!date) {
      alert('Please select journey date')
      return
    }

    // Navigate to buses page with search details
    window.location.href =
      `/buses?from=${encodeURIComponent(from)}&to=${encodeURIComponent(to)}&date=${date}`
  }

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-800 to-blue-500 px-6 py-16 text-white md:py-24">
        <div className="mx-auto max-w-7xl">
          <h1 className="mb-4 text-4xl font-extrabold md:text-6xl">
            Travel Anywhere,
            <br />
            Anytime!
          </h1>

          <p className="mb-8 max-w-xl text-lg text-blue-100">
            Book your bus tickets easily, choose your seats,
            and enjoy a comfortable journey.
          </p>

          <div className="flex flex-wrap gap-4 text-sm font-medium">
            <span className="rounded-full bg-white/15 px-4 py-2">
              Easy Booking
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              Best Routes
            </span>
            <span className="rounded-full bg-white/15 px-4 py-2">
              Comfortable Travel
            </span>
          </div>
        </div>
      </section>

      {/* Search Form */}
      <section className="relative mx-auto -mt-8 max-w-7xl px-4">
        <form
          onSubmit={handleSearch}
          className="grid gap-5 rounded-2xl bg-white p-6 shadow-xl md:grid-cols-4 md:p-8"
        >
          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              From
            </label>

            <select
              value={from}
              onChange={(e) => setFrom(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              To
            </label>

            <select
              value={to}
              onChange={(e) => setTo(e.target.value)}
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
            >
              {cities.map((city) => (
                <option key={city} value={city}>
                  {city}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label className="mb-2 block font-semibold text-slate-700">
              Journey Date
            </label>

            <input
              type="date"
              min={new Date().toLocaleDateString('en-CA')}
              value={date}
              onChange={(e) => setDate(e.target.value)}
              required
              className="w-full rounded-lg border border-slate-300 p-3 outline-none focus:border-blue-600"
            />
          </div>

          <div className="flex items-end">
            <button
              type="submit"
              className="w-full rounded-lg bg-orange-500 px-5 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Search Buses
            </button>
          </div>
        </form>
      </section>

      {/* Popular Routes */}
      <section className="mx-auto max-w-7xl px-6 py-16">
        <h2 className="mb-2 text-3xl font-bold text-slate-800">
          Popular Routes
        </h2>

        <p className="mb-8 text-slate-500">
          Explore popular destinations for your next trip.
        </p>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            { from: 'Hyderabad', to: 'Khammam', price: 350 },
            { from: 'Hyderabad', to: 'Vijayawada', price: 500 },
            { from: 'Hyderabad', to: 'Warangal', price: 250 },
          ].map((route) => (
            <div
              key={route.to}
              className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-lg"
            >
              <div className="mb-4 flex items-center justify-between">
                <span className="text-2xl">🚌</span>
                <span className="rounded-full bg-blue-50 px-3 py-1 text-sm text-blue-700">
                  Popular
                </span>
              </div>

              <h3 className="text-lg font-bold text-slate-800">
                {route.from} → {route.to}
              </h3>

              <p className="mt-2 text-slate-500">
                Starting from{' '}
                <span className="font-bold text-green-600">
                  ₹{route.price}
                </span>
              </p>

              <button
                onClick={() => {
                  setFrom(route.from)
                  setTo(route.to)
                  window.scrollTo({ top: 0, behavior: 'smooth' })
                }}
                className="mt-5 w-full rounded-lg border border-blue-600 py-2 font-semibold text-blue-600 transition hover:bg-blue-600 hover:text-white"
              >
                Select Route
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section className="bg-white px-6 py-16">
        <div className="mx-auto max-w-7xl">
          <h2 className="mb-10 text-center text-3xl font-bold text-slate-800">
            Why Choose BusGo?
          </h2>

          <div className="grid gap-8 text-center md:grid-cols-3">
            <div className="rounded-xl p-6">
              <div className="mb-3 text-4xl">🎫</div>
              <h3 className="mb-2 text-xl font-bold">
                Easy Booking
              </h3>
              <p className="text-slate-500">
                Search routes and book your tickets in a few clicks.
              </p>
            </div>

            <div className="rounded-xl p-6">
              <div className="mb-3 text-4xl">💺</div>
              <h3 className="mb-2 text-xl font-bold">
                Choose Your Seat
              </h3>
              <p className="text-slate-500">
                Pick your preferred seats for a comfortable journey.
              </p>
            </div>

            <div className="rounded-xl p-6">
              <div className="mb-3 text-4xl">📱</div>
              <h3 className="mb-2 text-xl font-bold">
                Booking Details
              </h3>
              <p className="text-slate-500">
                Keep your booking information organized in one place.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-900 px-6 py-6 text-center text-slate-300">
        <p>© {new Date().getFullYear()} BusGo. All rights reserved.</p>
      </footer>

    </div>
  )
}
