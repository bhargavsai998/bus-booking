
import { useSearchParams, useNavigate } from 'react-router-dom'

export default function Buses() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()

  const from = searchParams.get('from') || 'Hyderabad'
  const to = searchParams.get('to') || 'Khammam'
  const date = searchParams.get('date') || ''

  const buses = [
    {
      id: 1,
      name: 'Orange Travels',
      type: 'AC Sleeper',
      departure: '10:00 PM',
      arrival: '04:30 AM',
      duration: '6h 30m',
      price: 850,
      seats: 12,
    },
    {
      id: 2,
      name: 'VRL Travels',
      type: 'AC Seater',
      departure: '08:00 PM',
      arrival: '02:00 AM',
      duration: '6h',
      price: 650,
      seats: 18,
    },
    {
      id: 3,
      name: 'Morning Star Travels',
      type: 'Non-AC Sleeper',
      departure: '09:30 PM',
      arrival: '04:00 AM',
      duration: '6h 30m',
      price: 550,
      seats: 8,
    },
    {
      id: 4,
      name: 'Kaveri Travels',
      type: 'AC Sleeper',
      departure: '11:00 PM',
      arrival: '05:00 AM',
      duration: '6h',
      price: 950,
      seats: 15,
    },
  ]
function selectSeats(bus) {
  const token = localStorage.getItem('access')

  if (!token) {
    alert('Please login first to select seats!')

    navigate('/login', {
      state: {
        bus,
        from,
        to,
        date,
      },
    })

    return
  }

  navigate('/seats', {
    state: {
      bus,
      from,
      to,
      date,
    },
  })
}
  return (
    <div className="min-h-screen bg-slate-100">

      {/* Page Header */}
      <div className="bg-blue-700 px-6 py-8 text-white">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-3xl font-bold">
            Available Buses
          </h1>

          <p className="mt-3 text-blue-100">
            {from} → {to}
            {date && ` | Journey Date: ${date}`}
          </p>
        </div>
      </div>

      <main className="mx-auto max-w-6xl px-4 py-10">

        <h2 className="mb-6 text-2xl font-bold text-slate-800">
          {buses.length} Buses Found
        </h2>

        <div className="space-y-5">
          {buses.map((bus) => (
            <div
              key={bus.id}
              className="rounded-2xl bg-white p-5 shadow-sm transition hover:shadow-lg md:p-6"
            >
              <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">

                {/* Bus Details */}
                <div>
                  <h3 className="text-xl font-bold text-slate-800">
                    {bus.name}
                  </h3>

                  <p className="mt-1 text-sm text-slate-500">
                    🚌 {bus.type}
                  </p>

                  <p className="mt-3 text-sm text-green-700">
                    ✓ {bus.seats} seats available
                  </p>
                </div>

                {/* Journey Time */}
                <div className="flex items-center justify-between gap-4 md:justify-center md:gap-8">
                  <div>
                    <h4 className="text-xl font-bold text-slate-800">
                      {bus.departure}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {from}
                    </p>
                  </div>

                  <div className="text-center">
                    <p className="text-xs text-slate-500">
                      {bus.duration}
                    </p>
                    <div className="mt-2 w-20 border-t-2 border-dashed border-slate-300" />
                  </div>

                  <div>
                    <h4 className="text-xl font-bold text-slate-800">
                      {bus.arrival}
                    </h4>
                    <p className="text-sm text-slate-500">
                      {to}
                    </p>
                  </div>
                </div>

                {/* Price and Button */}
                <div className="border-t border-slate-100 pt-4 md:border-l md:border-t-0 md:pl-6 md:pt-0">
                  <p className="text-sm text-slate-500">
                    Starting from
                  </p>

                  <h3 className="my-1 text-2xl font-bold text-blue-700">
                    ₹{bus.price}
                  </h3>

                  <button
                    onClick={() => selectSeats(bus)}
                    className="mt-2 w-full rounded-lg bg-orange-500 px-5 py-3 font-semibold text-white transition hover:bg-orange-600"
                  >
                    Select Seats
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>

        <p className="mt-8 text-center text-sm text-slate-500">
          Prices and bus schedules shown are sample data for this project.
        </p>

      </main>
    </div>
  )
}
