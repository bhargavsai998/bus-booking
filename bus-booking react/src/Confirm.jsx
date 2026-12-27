
import { Link, useLocation } from 'react-router-dom'

export default function Confirm() {
  const location = useLocation()
  const booking = location.state?.booking

  // No booking details
  if (!booking) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
        <div className="rounded-2xl bg-white p-8 text-center shadow-lg">
          <div className="text-6xl">🎫</div>

          <h1 className="mt-4 text-2xl font-bold text-slate-800">
            No Booking Found
          </h1>

          <p className="mt-3 text-slate-500">
            Please complete a booking to view confirmation.
          </p>

          <Link
            to="/"
            className="mt-6 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
          >
            Go to Home
          </Link>
        </div>
      </div>
    )
  }

  // Django backend field names
  const pnr = booking.pnr
  const busName = booking.bus_name
  const source = booking.source
  const destination = booking.destination
  const journeyDate = booking.journey_date
  const passengerName = booking.passenger_name
  const passengerPhone = booking.passenger_phone
  const seats = booking.seats
  const totalAmount = booking.total_amount

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-3xl">

        {/* Success Message */}
        <div className="mb-8 rounded-2xl bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-100 text-5xl text-green-600">
            ✓
          </div>

          <h1 className="mt-5 text-3xl font-extrabold text-slate-800">
            Booking Confirmed!
          </h1>

          <p className="mt-3 text-slate-500">
            Thank you for booking with BusGo. Your booking details are below.
          </p>

          <div className="mt-5 inline-block rounded-full bg-green-100 px-4 py-2 text-sm font-semibold text-green-700">
            Status: Confirmed
          </div>
        </div>

        {/* Ticket */}
        <div className="overflow-hidden rounded-2xl bg-white shadow-lg">

          <div className="flex items-center justify-between bg-blue-700 p-6 text-white">
            <div>
              <h2 className="text-2xl font-bold">BusGo</h2>
              <p className="mt-1 text-sm text-blue-100">
                Electronic Bus Ticket
              </p>
            </div>

            <span className="text-4xl">🚌</span>
          </div>

          <div className="p-6 sm:p-8">

            {/* Booking ID */}
            <div className="mb-6 rounded-xl border border-dashed border-blue-300 bg-blue-50 p-4">
              <p className="text-sm text-slate-500">
                PNR Number
              </p>

              <h3 className="mt-1 text-xl font-bold text-blue-700">
                {pnr || 'N/A'}
              </h3>
            </div>

            {/* Journey */}
            <div className="grid gap-6 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">From</p>
                <h3 className="mt-1 text-xl font-bold text-slate-800">
                  {source || 'N/A'}
                </h3>
              </div>

              <div>
                <p className="text-sm text-slate-500">To</p>
                <h3 className="mt-1 text-xl font-bold text-slate-800">
                  {destination || 'N/A'}
                </h3>
              </div>

              <div>
                <p className="text-sm text-slate-500">Journey Date</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {journeyDate || 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Bus Name</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {busName || 'Bus'}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Seat Numbers</p>
                <p className="mt-1 font-semibold text-blue-700">
                  {Array.isArray(seats)
                    ? seats.join(', ')
                    : seats || 'N/A'}
                </p>
              </div>
            </div>

            <div className="my-7 border-t border-dashed border-slate-300" />

            {/* Passenger Details */}
            <h3 className="mb-4 text-xl font-bold text-slate-800">
              Passenger Details
            </h3>

            <div className="grid gap-5 sm:grid-cols-2">
              <div>
                <p className="text-sm text-slate-500">Full Name</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {passengerName || 'N/A'}
                </p>
              </div>

              <div>
                <p className="text-sm text-slate-500">Mobile Number</p>
                <p className="mt-1 font-semibold text-slate-800">
                  {passengerPhone || 'N/A'}
                </p>
              </div>
            </div>

            {/* Fare */}
            <div className="mt-8 flex items-center justify-between rounded-xl bg-green-50 p-5">
              <div>
                <p className="text-sm text-slate-500">Total Amount</p>
                <p className="mt-1 text-2xl font-extrabold text-green-700">
                  ₹{totalAmount ?? 0}
                </p>
              </div>

              <span className="rounded-full bg-green-100 px-3 py-2 text-sm font-semibold text-green-700">
                Saved in Database
              </span>
            </div>

            {/* Actions */}
            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <button
                type="button"
                onClick={() => window.print()}
                className="rounded-lg bg-blue-600 px-5 py-3 font-bold text-white transition hover:bg-blue-700"
              >
                Print Ticket
              </button>

              <Link
                to="/mybooking"
                className="rounded-lg border border-blue-600 px-5 py-3 text-center font-bold text-blue-600 transition hover:bg-blue-50"
              >
                My Bookings
              </Link>

              <Link
                to="/"
                className="rounded-lg bg-orange-500 px-5 py-3 text-center font-bold text-white transition hover:bg-orange-600 sm:col-span-2"
              >
                Back to Home
              </Link>
            </div>

          </div>
        </div>

        <p className="mt-6 text-center text-sm text-slate-500">
          Thank you for choosing BusGo. Have a safe journey!
        </p>
      </div>
    </div>
  )
}
