"use client"

import { useState } from "react"
import { toast } from 'react-toastify'

function BookingForm({ onBookingSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    destination: "",
    startDate: "",
    endDate: "",
    travelers: "1",
    notes: "",
  })

  const [errors, setErrors] = useState({})
  const [submitted, setSubmitted] = useState(false)

  const validateForm = () => {
    const newErrors = {}

    if (!formData.name.trim()) {
      newErrors.name = "Name is required"
      toast.error("❌ Name is required")
    }
    if (formData.name.trim() && /\d/.test(formData.name)) {
      newErrors.name = "Name cannot contain numbers"
      toast.error("❌ Name cannot contain numbers")
    }
    if (!formData.email.trim()) {
      newErrors.email = "Email is required"
      toast.error("❌ Email is required")
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = "Invalid email"
      toast.error("❌ Invalid email format")
    }
    if (!formData.destination.trim()) {
      newErrors.destination = "Destination is required"
      toast.error("❌ Destination is required")
    }
    if (!formData.startDate) {
      newErrors.startDate = "Start date is required"
      toast.error("❌ Start date is required")
    }
    if (!formData.endDate) {
      newErrors.endDate = "End date is required"
      toast.error("❌ End date is required")
    }
    if (new Date(formData.startDate) >= new Date(formData.endDate)) {
      newErrors.endDate = "End date must be after start date"
      toast.error("❌ End date must be after start date")
    }
    if (!formData.travelers || Number.parseInt(formData.travelers) < 1) {
      newErrors.travelers = "At least 1 traveler required"
      toast.error("❌ At least 1 traveler required")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSubmit = (e) => {
    e.preventDefault()

    if (!validateForm()) return

    const newBooking = {
      id: Date.now().toString(),
      name: formData.name,
      email: formData.email,
      destination: formData.destination,
      startDate: formData.startDate,
      endDate: formData.endDate,
      travelers: Number.parseInt(formData.travelers),
      notes: formData.notes,
      status: "confirmed",
      bookingDate: new Date().toISOString().split("T")[0],
    }

    onBookingSubmit(newBooking)
    setSubmitted(true)
    toast.success("✅ Booking confirmed! We will contact you soon.")

    // Reset form
    setFormData({
      name: "",
      email: "",
      destination: "",
      startDate: "",
      endDate: "",
      travelers: "1",
      notes: "",
    })
    setErrors({})

    // Hide success message after 3 seconds
    setTimeout(() => setSubmitted(false), 3000)
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => {
        const newErrors = { ...prev }
        delete newErrors[name]
        return newErrors
      })
    }
  }

  return (
    <>
      {submitted && (
        <div className="mb-6 p-4 bg-green-50 border border-green-200 rounded-lg">
          <p className="text-green-800 font-semibold">Booking confirmed! We will contact you soon.</p>
        </div>
      )}
      <form onSubmit={handleSubmit} className="bg-card border border-border rounded-lg p-6 shadow-sm">
        <h2 className="text-2xl font-bold mb-6 text-foreground">Book Your Trip</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Name */}
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
              Full Name *
            </label>
            <input
              id="name"
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="John Doe"
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
          </div>

          {/* Email */}
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
              Email *
            </label>
            <input
              id="email"
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="john@example.com"
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.email && <p className="text-destructive text-sm mt-1">{errors.email}</p>}
          </div>

          {/* Destination */}
          <div>
            <label htmlFor="destination" className="block text-sm font-medium text-foreground mb-2">
              Destination *
            </label>
            <input
              id="destination"
              type="text"
              name="destination"
              value={formData.destination}
              onChange={handleChange}
              placeholder="e.g., Bali, Paris, Tokyo"
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.destination && <p className="text-destructive text-sm mt-1">{errors.destination}</p>}
          </div>

          {/* Number of Travelers */}
          <div>
            <label htmlFor="travelers" className="block text-sm font-medium text-foreground mb-2">
              Number of Travelers *
            </label>
            <input
              id="travelers"
              type="number"
              name="travelers"
              min="1"
              value={formData.travelers}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.travelers && <p className="text-destructive text-sm mt-1">{errors.travelers}</p>}
          </div>

          {/* Start Date */}
          <div>
            <label htmlFor="startDate" className="block text-sm font-medium text-foreground mb-2">
              Start Date *
            </label>
            <input
              id="startDate"
              type="date"
              name="startDate"
              value={formData.startDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.startDate && <p className="text-destructive text-sm mt-1">{errors.startDate}</p>}
          </div>

          {/* End Date */}
          <div>
            <label htmlFor="endDate" className="block text-sm font-medium text-foreground mb-2">
              End Date *
            </label>
            <input
              id="endDate"
              type="date"
              name="endDate"
              value={formData.endDate}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
            {errors.endDate && <p className="text-destructive text-sm mt-1">{errors.endDate}</p>}
          </div>
        </div>

        {/* Notes */}
        <div className="mt-6">
          <label htmlFor="notes" className="block text-sm font-medium text-foreground mb-2">
            Special Requests (Optional)
          </label>
          <textarea
            id="notes"
            name="notes"
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special requests or notes..."
            rows="4"
            className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200 resize-none"
          />
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className="w-full mt-6 bg-accent text-accent-foreground py-3 rounded-md font-semibold transition-colors duration-200 hover:opacity-90 active:scale-95"
        >
          Confirm Booking
        </button>
      </form>
    </>
  )
}

export default BookingForm