"use client"

import { useState } from "react"
import BookingForm from "../components/travel/BookingForm"
import { saveBooking, getBookings } from "../data/bookings"

function Bookings() {
  const [bookings, setBookings] = useState(getBookings())

  const handleBookingSubmit = (booking) => {
    saveBooking(booking)
    setBookings([...bookings, booking])
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Book a Trip</h1>
        <p className="text-lg text-muted-foreground">Create your perfect travel experience</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Booking Form */}
        <div className="lg:col-span-2">
          <BookingForm onBookingSubmit={handleBookingSubmit} />
        </div>

        {/* Recent Bookings */}
        <div>
          <h3 className="text-xl font-bold text-foreground mb-4">Recent Bookings</h3>
          <div className="space-y-4">
            {bookings.length === 0 ? (
              <p className="text-sm text-muted-foreground">No bookings yet. Create your first booking!</p>
            ) : (
              bookings
                .slice()
                .reverse()
                .map((booking) => (
                  <div key={booking.id} className="bg-card border border-border rounded-lg p-4 shadow-sm">
                    <p className="font-semibold text-foreground">{booking.destination}</p>
                    <p className="text-sm text-muted-foreground">{booking.travelers} traveler(s)</p>
                    <p className="text-sm text-muted-foreground">
                      {booking.startDate} to {booking.endDate}
                    </p>
                    <span className="inline-block mt-2 px-3 py-1 bg-green-100 text-green-800 rounded text-xs font-medium">
                      {booking.status}
                    </span>
                  </div>
                ))
            )}
          </div>
        </div>
      </div>
    </>
  )
}

export default Bookings
