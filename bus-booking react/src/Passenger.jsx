
import { useState } from 'react'
import { useLocation, useNavigate, Link } from 'react-router-dom'
import API from './services/api'

export default function Passenger() {
  const location = useLocation()
  const navigate = useNavigate()

  const bookingDetails = location.state || {}

  const bus = bookingDetails.bus
  const from = bookingDetails.from
  const to = bookingDetails.to
  const date = bookingDetails.date
  const seats = bookingDetails.seats || []
  const totalFare = bookingDetails.totalFare || 0

  const savedPassenger = bookingDetails.passenger || {}

  const [name, setName] = useState(savedPassenger.name || '')
  const [age, setAge] = useState(savedPassenger.age || '')
  const [gender, setGender] = useState(savedPassenger.gender || '')
  const [phone, setPhone] = useState(savedPassenger.phone || '')
  const [email, setEmail] = useState(savedPassenger.email || '')

  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  // Check whether journey details are available
  if (!bus || seats.length === 0) {
    return (
      <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
        <div className="bg-white rounded-xl shadow-md p-8 text-center max-w-md w-full">
          <h2 className="text-2xl font-bold text-gray-800 mb-3">
            Booking Details Not Found
          </h2>

          <p className="text-gray-500 mb-6">
            Please select a bus and seats before entering passenger details.
          </p>

          <button
            onClick={() => navigate('/buses')}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700"
          >
            Search Buses
          </button>
        </div>
      </div>
    )
  }

  // Save passenger details and redirect to login
  function redirectToLogin() {
    const passengerData = {
      name,
      age,
      gender,
      phone,
      email,
    }

    navigate('/login', {
      state: {
        returnTo: '/passenger',
        bookingData: {
          ...bookingDetails,
          passenger: passengerData,
        },
      },
    })
  }

  // Confirm booking
  async function handleBooking(e) {
    e.preventDefault()
    setError('')

    // Basic validation
    if (!name.trim() || !age || !gender || !phone.trim() || !email.trim()) {
      setError('Please fill in all passenger details.')
      return
    }

    if (Number(age) < 1 || Number(age) > 120) {
      setError('Please enter a valid age.')
      return
    }

    if (!/^[0-9]{10}$/.test(phone.trim())) {
      setError('Please enter a valid 10-digit mobile number.')
      return
    }

    // Check login
    const token = localStorage.getItem('access')
    console.log('Passenger access token:', token)
    if (!token) {
      alert('Please login to confirm your booking.')
      redirectToLogin()
      return
    }

    // Data sent to Django BookingSerializer
    const bookingData = {
      bus_name: bus.name,
      source: from,
      destination: to,
      journey_date: date,
      seats: seats,
      passenger_name: name.trim(),
      passenger_phone: phone.trim(),
      total_amount: totalFare,
    }

    try {
      setLoading(true)

      const response = await API.post('bookings/create/', bookingData)

      alert('Booking successful!')

      navigate('/booking', {
        state: {
          booking: response.data,
        },
        replace: true,
      })
    } catch (err) {
      console.error('Booking Error:', err.response?.data || err)

      if (err.response?.status === 401) {
        localStorage.removeItem('access')
        localStorage.removeItem('refresh')

        alert('Your login session expired. Please login again.')
        redirectToLogin()
      } else {
        const backendError = err.response?.data

        if (backendError && typeof backendError === 'object') {
          const messages = Object.entries(backendError)
            .map(([field, value]) => {
              const message = Array.isArray(value)
                ? value.join(', ')
                : typeof value === 'object'
                  ? JSON.stringify(value)
                  : value

              return `${field}: ${message}`
            })
            .join('\n')

          setError(messages || 'Booking failed. Please try again.')
        } else {
          setError('Booking failed. Please try again.')
        }
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-6xl mx-auto">

        {/* Page Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800">
            Passenger Details
          </h1>

          <p className="text-gray-500 mt-2">
            Enter your details to complete your bus booking.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Passenger Form */}
          <div className="lg:col-span-2">
            <form
              onSubmit={handleBooking}
              className="bg-white rounded-xl shadow-md p-6 md:p-8"
            >
              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Passenger Information
              </h2>

              {/* Full Name */}
              <div className="mb-5">
                <label className="block text-gray-700 font-medium mb-2">
                  Full Name
                </label>

                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Enter passenger name"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Age and Gender */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-5">

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Age
                  </label>

                  <input
                    type="number"
                    min="1"
                    max="120"
                    value={age}
                    onChange={(e) => setAge(e.target.value)}
                    placeholder="Enter age"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  />
                </div>

                <div>
                  <label className="block text-gray-700 font-medium mb-2">
                    Gender
                  </label>

                  <select
                    value={gender}
                    onChange={(e) => setGender(e.target.value)}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    required
                  >
                    <option value="">Select Gender</option>
                    <option value="Male">Male</option>
                    <option value="Female">Female</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

              </div>

              {/* Phone */}
              <div className="mb-5">
                <label className="block text-gray-700 font-medium mb-2">
                  Mobile Number
                </label>

                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter 10-digit mobile number"
                  maxLength="10"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Email */}
              <div className="mb-6">
                <label className="block text-gray-700 font-medium mb-2">
                  Email Address
                </label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email address"
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  required
                />
              </div>

              {/* Error Message */}
              {error && (
                <div className="bg-red-100 border border-red-300 text-red-700 p-4 rounded-lg mb-5 whitespace-pre-line">
                  {error}
                </div>
              )}

              {/* Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">

                <button
                  type="button"
                  onClick={() => navigate(-1)}
                  className="w-full sm:w-1/2 border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-100"
                >
                  Go Back
                </button>

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-1/2 bg-blue-600 text-white font-semibold py-3 rounded-lg hover:bg-blue-700 disabled:bg-gray-400"
                >
                  {loading ? 'Processing...' : 'Confirm Booking'}
                </button>

              </div>
            </form>
          </div>

          {/* Booking Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-md p-6 sticky top-6">

              <h2 className="text-xl font-bold text-gray-800 mb-6">
                Booking Summary
              </h2>

              {/* Bus */}
              <div className="mb-5">
                <p className="text-sm text-gray-500">Bus Name</p>
                <h3 className="font-bold text-gray-800 text-lg">
                  {bus.name}
                </h3>
              </div>

              <hr className="mb-5" />

              {/* Route */}
              <div className="mb-5">
                <p className="text-sm text-gray-500 mb-2">Journey Route</p>

                <div className="flex items-center justify-between gap-2">
                  <div>
                    <p className="font-bold text-gray-800">{from}</p>
                    <p className="text-xs text-gray-400">From</p>
                  </div>

                  <span className="text-blue-600 text-xl">→</span>

                  <div className="text-right">
                    <p className="font-bold text-gray-800">{to}</p>
                    <p className="text-xs text-gray-400">To</p>
                  </div>
                </div>
              </div>

              <hr className="mb-5" />

              {/* Date */}
              <div className="mb-5">
                <p className="text-sm text-gray-500">Journey Date</p>
                <p className="font-semibold text-gray-800">
                  {date || 'Not available'}
                </p>
              </div>

              <hr className="mb-5" />

              {/* Seats */}
              <div className="mb-5">
                <p className="text-sm text-gray-500 mb-2">
                  Selected Seats
                </p>

                <div className="flex flex-wrap gap-2">
                  {seats.map((seat, index) => (
                    <span
                      key={index}
                      className="bg-blue-100 text-blue-700 px-3 py-1 rounded-md font-medium"
                    >
                      {seat}
                    </span>
                  ))}
                </div>
              </div>

              <hr className="mb-5" />

              {/* Fare */}
              <div className="flex justify-between items-center">
                <span className="text-gray-600 font-medium">
                  Total Amount
                </span>

                <span className="text-2xl font-bold text-green-600">
                  ₹{Number(totalFare).toLocaleString('en-IN')}
                </span>
              </div>

              <p className="text-xs text-gray-400 mt-4">
                Please verify your journey and passenger details before confirming.
              </p>

            </div>
          </div>

        </div>
      </div>
    </div>
  )
}
