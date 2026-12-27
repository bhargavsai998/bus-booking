import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import API from './services/api'

export default function MyBookings() {
  const [bookings, setBookings] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [cancelingId, setCancelingId] = useState(null)

  useEffect(() => {
    fetchBookings()
  }, [])

  async function fetchBookings() {
    const token = localStorage.getItem('access')

    if (!token) {
      setError('Please login to view your bookings.')
      setLoading(false)
      return
    }

    try {
      const response = await API.get('bookings/my-bookings/')
      setBookings(Array.isArray(response.data) ? response.data : [])
      setError('')
    } catch (err) {
      console.error('Booking Error:', err.response?.data || err)

      if (err.response?.status === 401) {
        setError('Your session expired. Please login again.')
      } else {
        setError('Unable to load bookings. Please try again.')
      }
    } finally {
      setLoading(false)
    }
  }

  // Cancel booking
  async function handleCancelBooking(bookingId) {
    const confirmCancel = window.confirm(
      'Are you sure you want to cancel this booking?'
    )

    if (!confirmCancel) return

    try {
      setCancelingId(bookingId)

      await API.post(`bookings/cancel/${bookingId}/`)

      alert('Booking cancelled successfully!')

      await fetchBookings()

    } catch (err) {
      console.error(
        'Cancellation Error:',
        err.response?.data || err
      )

      alert(
        err.response?.data?.error ||
        err.response?.data?.message ||
        'Unable to cancel booking. Please try again.'
      )
    } finally {
      setCancelingId(null)
    }
  }

  if (loading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-100">
        <p className="text-lg font-semibold text-blue-700">
          Loading your bookings...
        </p>
      </div>
    )
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-slate-100 px-4">
        <h2 className="text-2xl font-bold text-red-600">
          {error}
        </h2>

        <Link
          to="/login"
          className="mt-5 rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white"
        >
          Login
        </Link>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-6xl">

        <h1 className="mb-2 text-3xl font-bold text-slate-800">
          My Bookings
        </h1>

        <p className="mb-8 text-slate-500">
          View all your BusGo bookings.
        </p>

        {bookings.length === 0 ? (
          <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
            <div className="text-6xl">🎫</div>

            <h2 className="mt-4 text-2xl font-bold text-slate-800">
              No Bookings Found
            </h2>

            <p className="mt-3 text-slate-500">
              You haven't booked any tickets yet.
            </p>

            <Link
              to="/buses"
              className="mt-6 inline-block rounded-lg bg-orange-500 px-6 py-3 font-bold text-white hover:bg-orange-600"
            >
              Book a Bus
            </Link>
          </div>
        ) : (
          <div className="space-y-5">
            {bookings.map((booking) => {
              const isCancelled = booking.status === 'CANCELLED'

              return (
                <div
                  key={booking.id}
                  className="rounded-2xl bg-white p-6 shadow-sm"
                >
                  <div className="flex flex-col justify-between gap-4 sm:flex-row">

                    <div>
                      <h2 className="text-xl font-bold text-blue-700">
                        {booking.bus_name}
                      </h2>

                      <p className="mt-2 text-slate-600">
                        {booking.source} → {booking.destination}
                      </p>
                    </div>

                    <div
                      className={`rounded-lg px-4 py-2 text-center font-semibold ${
                        isCancelled
                          ? 'bg-red-100 text-red-700'
                          : 'bg-green-100 text-green-700'
                      }`}
                    >
                      {isCancelled ? 'Cancelled' : 'Confirmed'}
                    </div>

                  </div>

                  <div className="my-5 border-t border-dashed border-slate-300" />

                  <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

                    <div>
                      <p className="text-sm text-slate-500">PNR Number</p>
                      <p className="font-bold text-slate-800">
                        {booking.pnr}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Journey Date</p>
                      <p className="font-semibold text-slate-800">
                        {booking.journey_date}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Passenger Name</p>
                      <p className="font-semibold text-slate-800">
                        {booking.passenger_name}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Mobile Number</p>
                      <p className="font-semibold text-slate-800">
                        {booking.passenger_phone}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Seats</p>
                      <p className="font-semibold text-blue-700">
                        {Array.isArray(booking.seats)
                          ? booking.seats.join(', ')
                          : booking.seats}
                      </p>
                    </div>

                    <div>
                      <p className="text-sm text-slate-500">Total Amount</p>
                      <p className="text-xl font-bold text-green-600">
                        ₹{booking.total_amount}
                      </p>
                    </div>

                  </div>

                  {/* Cancel Button */}
                  <div className="mt-6 flex justify-end">

                    {!isCancelled ? (
                      <button
                        onClick={() => handleCancelBooking(booking.id)}
                        disabled={cancelingId === booking.id}
                        className="rounded-lg bg-red-600 px-6 py-3 font-semibold text-white hover:bg-red-700 disabled:cursor-not-allowed disabled:opacity-50"
                      >
                        {cancelingId === booking.id
                          ? 'Cancelling...'
                          : 'Cancel Booking'}
                      </button>
                    ) : (
                      <p className="font-semibold text-red-600">
                        This booking has been cancelled.
                      </p>
                    )}

                  </div>

                </div>
              )
            })}
          </div>
        )}

        <Link
          to="/"
          className="mt-8 inline-block rounded-lg bg-blue-600 px-6 py-3 font-semibold text-white hover:bg-blue-700"
        >
          Back to Home
        </Link>

      </div>
    </div>
  )
}