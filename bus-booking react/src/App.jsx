import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

import { BrowserRouter, Route, Routes, Navigate, useLocation} from 'react-router-dom'

import Navbar from './Navbar'
import Home from './Home'
import Buses from './SearchBuses'
import Seats from './Seat'
import Confirm from './Confirm'
import MyBookings from './Mybooking'
import Login from './Login'
import Passenger from './Passenger'
import Register from './Register'

function ProtectedRoute({ children }) {
  const token = localStorage.getItem('access')
  const location = useLocation()

  if (!token) {
    return (
      <Navigate
        to="/login"
        state={{
          returnTo: location.pathname,
          bookingData: location.state
        }}
        replace
      />
    )
  }

  return children
}

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        {/* Public pages */}
        <Route path="/" element={<Home />} />
        <Route path="/buses" element={<Buses />} />
        <Route path="/login" element={<Login />} />
        <Route path="/booking" element={<Confirm />} />
        <Route path="/passenger" element={<Passenger />}/>
        <Route path="/mybooking"element={<MyBookings />}/>
        <Route path='/register' element={<Register/>}/>




        {/* Protected pages */}
        <Route
          path="/seats"
          element={
            <ProtectedRoute>
              <Seats />
            </ProtectedRoute>
          }
        />
      </Routes>
    </BrowserRouter>
  )
}

export default App
