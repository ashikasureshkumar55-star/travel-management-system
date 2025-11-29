import { getBookings } from "../data/bookings"

function MyTrips() {
  const bookings = getBookings()
  const confirmedTrips = bookings.filter((b) => b.status === "confirmed")

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Trips</h1>
        <p className="text-lg text-muted-foreground">Your confirmed and upcoming travels</p>
      </div>

      {confirmedTrips.length === 0 ? (
        <div className="bg-card border border-border rounded-lg p-8 text-center">
          <p className="text-lg text-muted-foreground mb-4">No confirmed trips yet.</p>
          <a href="/bookings" className="text-primary font-semibold hover:underline">
            Book your first trip →
          </a>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {confirmedTrips.map((trip) => (
            <div key={trip.id} className="bg-card border border-border rounded-lg p-6 shadow-sm">
              <div className="mb-4">
                <h3 className="text-2xl font-bold text-foreground">{trip.destination}</h3>
                <p className="text-sm text-muted-foreground">Booked on {trip.bookingDate}</p>
              </div>

              <div className="space-y-3 mb-6 border-t border-border pt-6">
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Traveler Name</span>
                  <span className="font-semibold text-foreground">{trip.name}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Number of Travelers</span>
                  <span className="font-semibold text-foreground">{trip.travelers}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Travel Dates</span>
                  <span className="font-semibold text-foreground">
                    {trip.startDate} to {trip.endDate}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-muted-foreground">Duration</span>
                  <span className="font-semibold text-foreground">
                    {Math.ceil((new Date(trip.endDate) - new Date(trip.startDate)) / (1000 * 60 * 60 * 24))} days
                  </span>
                </div>
              </div>

              {trip.notes && (
                <div className="border-t border-border pt-4">
                  <p className="text-sm font-semibold text-foreground mb-2">Special Requests</p>
                  <p className="text-sm text-muted-foreground">{trip.notes}</p>
                </div>
              )}

              <button className="w-full mt-6 px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium transition-colors duration-200 hover:opacity-90">
                View Details
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  )
}

export default MyTrips
