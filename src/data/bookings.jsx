export const BOOKINGS_STORAGE_KEY = "travel_bookings"

export const getBookings = () => {
  try {
    const bookings = localStorage.getItem(BOOKINGS_STORAGE_KEY)
    return bookings ? JSON.parse(bookings) : []
  } catch {
    return []
  }
}

export const saveBooking = (booking) => {
  const bookings = getBookings()
  bookings.push(booking)
  localStorage.setItem(BOOKINGS_STORAGE_KEY, JSON.stringify(bookings))
}

export const getProfile = () => {
  try {
    const profile = localStorage.getItem("travel_profile")
    return profile
      ? JSON.parse(profile)
      : {
          name: "John Doe",
          email: "john@example.com",
          phone: "+1 (555) 123-4567",
          address: "New York, USA",
        }
  } catch {
    return {
      name: "John Doe",
      email: "john@example.com",
      phone: "+1 (555) 123-4567",
      address: "New York, USA",
    }
  }
}

export const saveProfile = (profile) => {
  localStorage.setItem("travel_profile", JSON.stringify(profile))
}
