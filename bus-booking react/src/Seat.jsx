import { useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

export default function Seats() {
  const location = useLocation()
  const navigate = useNavigate()

  const { bus, from, to, date } = location.state || {}

  const [selectedSeats, setSelectedSeats] = useState([])

  // Demo seats that are already booked
  const bookedSeats = ['A2', 'B3', 'C1', 'D4']

  const seatRows = [
    ['A1', 'A2', 'A3', 'A4'],
    ['B1', 'B2', 'B3', 'B4'],
    ['C1', 'C2', 'C3', 'C4'],
    ['D1', 'D2', 'D3', 'D4'],
    ['E1', 'E2', 'E3', 'E4'],
    ['F1', 'F2', 'F3', 'F4'],
  ]

  const price = bus?.price || 650

  // Select or deselect a seat
  function toggleSeat(seat) {
    if (bookedSeats.includes(seat)) return

    setSelectedSeats((previous) =>
      previous.includes(seat)
        ? previous.filter((item) => item !== seat)
        : [...previous, seat]
    )
  }

  // Continue to passenger details
  function continueBooking() {
    if (selectedSeats.length === 0) {
      alert('Please select at least one seat')
      return
    }

    navigate('/passenger', {
      state: {
        bus: bus || {
          name: 'Demo Bus',
          type: 'AC Seater',
          price,
        },
        from: from || 'Hyderabad',
        to: to || 'Khammam',
        date: date || '',
        seats: selectedSeats,
        totalFare: selectedSeats.length * price,
      },
    })
  }

  return (
    <div className="min-h-screen bg-slate-100 px-4 py-10">
      <div className="mx-auto max-w-5xl">

        {/* Heading */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-800">
            Select Your Seats
          </h1>

          <p className="mt-2 text-slate-500">
            Choose your preferred seats for a comfortable journey.
          </p>
        </div>

        {/* Bus Information */}
        <div className="mb-8 rounded-2xl bg-blue-700 p-6 text-white shadow-lg">
          <h2 className="text-2xl font-bold">
            {bus?.name || 'Demo Bus'}
          </h2>

          <p className="mt-2 text-blue-100">
            {bus?.type || 'AC Seater'} | {from || 'Hyderabad'} → {to || 'Khammam'}
          </p>

          {date && (
            <p className="mt-1 text-blue-100">
              Journey Date: {date}
            </p>
          )}

          <p className="mt-3 text-xl font-semibold">
            ₹{price} per seat
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">

          {/* Seat Layout */}
          <div className="rounded-2xl bg-white p-6 shadow-sm">
            <div className="mb-6 flex items-center justify-between">
              <h2 className="text-xl font-bold text-slate-800">
                Bus Seat Layout
              </h2>

              <span className="text-2xl">🚌</span>
            </div>

            {/* Seat Legend */}
            <div className="mb-8 flex flex-wrap gap-4 text-sm">
              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-slate-200" />
                Available
              </div>

              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-blue-600" />
                Selected
              </div>

              <div className="flex items-center gap-2">
                <span className="h-4 w-4 rounded bg-red-400" />
                Booked
              </div>
            </div>

            {/* Driver */}
            <div className="mb-6 flex justify-end">
              <div className="rounded-lg border border-slate-200 px-4 py-2 text-sm text-slate-500">
                🚗 Driver
              </div>
            </div>

            {/* Seats */}
            <div className="space-y-4">
              {seatRows.map((row) => (
                <div
                  key={row[0]}
                  className="grid grid-cols-4 gap-3"
                >
                  {row.map((seat) => {
                    const isBooked = bookedSeats.includes(seat)
                    const isSelected = selectedSeats.includes(seat)

                    return (
                      <button
                        key={seat}
                        type="button"
                        disabled={isBooked}
                        onClick={() => toggleSeat(seat)}
                        className={`rounded-lg py-3 text-sm font-bold transition ${
                          isBooked
                            ? 'cursor-not-allowed bg-red-400 text-white'
                            : isSelected
                              ? 'bg-blue-600 text-white ring-2 ring-blue-300'
                              : 'bg-slate-200 text-slate-700 hover:bg-blue-100'
                        }`}
                      >
                        {seat}
                      </button>
                    )
                  })}
                </div>
              ))}
            </div>

            <p className="mt-6 text-center text-sm text-slate-500">
              Select one or more available seats.
            </p>
          </div>

          {/* Booking Summary */}
          <div className="h-fit rounded-2xl bg-white p-6 shadow-sm">
            <h2 className="mb-6 text-xl font-bold text-slate-800">
              Booking Summary
            </h2>

            <div className="space-y-4 text-slate-600">
              <div className="flex justify-between gap-4">
                <span>From</span>
                <span className="font-semibold text-slate-800">
                  {from || 'Hyderabad'}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>To</span>
                <span className="font-semibold text-slate-800">
                  {to || 'Khammam'}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Journey Date</span>
                <span className="font-semibold text-slate-800">
                  {date || 'Not selected'}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Selected Seats</span>
                <span className="max-w-40 text-right font-semibold text-blue-700">
                  {selectedSeats.length
                    ? selectedSeats.join(', ')
                    : 'None'}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Number of Seats</span>
                <span className="font-semibold text-slate-800">
                  {selectedSeats.length}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span>Price per Seat</span>
                <span className="font-semibold text-slate-800">
                  ₹{price}
                </span>
              </div>
            </div>

            <div className="my-6 border-t border-dashed border-slate-300" />

            <div className="flex items-center justify-between">
              <span className="text-lg font-bold text-slate-800">
                Total Fare
              </span>

              <span className="text-2xl font-bold text-green-600">
                ₹{selectedSeats.length * price}
              </span>
            </div>

            <button
              type="button"
              onClick={continueBooking}
              className="mt-6 w-full rounded-lg bg-orange-500 py-3 font-bold text-white transition hover:bg-orange-600"
            >
              Continue to Booking
            </button>

            <button
              type="button"
              onClick={() => navigate(-1)}
              className="mt-3 w-full rounded-lg border border-slate-300 py-3 font-semibold text-slate-700 transition hover:bg-slate-100"
            >
              Back to Buses
            </button>
          </div>

        </div>
      </div>
    </div>
  )
}
