"use client"

import { useState } from "react"
import { getProfile, saveProfile } from "../data/bookings"

function Profile() {
  const [profile, setProfile] = useState(getProfile())
  const [isEditing, setIsEditing] = useState(false)
  const [formData, setFormData] = useState(profile)

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSave = () => {
    saveProfile(formData)
    setProfile(formData)
    setIsEditing(false)
  }

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">My Profile</h1>
        <p className="text-lg text-muted-foreground">Manage your account information</p>
      </div>

      <div className="max-w-2xl">
        <div className="bg-card border border-border rounded-lg p-8 shadow-sm">
          {!isEditing ? (
            <>
              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">Full Name</p>
                <p className="text-xl font-semibold text-foreground">{profile.name}</p>
              </div>

              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">Email Address</p>
                <p className="text-xl font-semibold text-foreground">{profile.email}</p>
              </div>

              <div className="mb-6 pb-6 border-b border-border">
                <p className="text-sm text-muted-foreground mb-1">Phone Number</p>
                <p className="text-xl font-semibold text-foreground">{profile.phone}</p>
              </div>

              <div className="mb-8">
                <p className="text-sm text-muted-foreground mb-1">Address</p>
                <p className="text-xl font-semibold text-foreground">{profile.address}</p>
              </div>

              <button
                onClick={() => setIsEditing(true)}
                className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium transition-colors duration-200 hover:opacity-90"
              >
                Edit Profile
              </button>
            </>
          ) : (
            <>
              <div className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name
                  </label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-foreground mb-2">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  />
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
                    Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
                  />
                </div>
              </div>

              <div className="mt-8 flex gap-4">
                <button
                  onClick={handleSave}
                  className="px-6 py-2 bg-primary text-primary-foreground rounded-md font-medium transition-colors duration-200 hover:opacity-90"
                >
                  Save Changes
                </button>
                <button
                  onClick={() => setIsEditing(false)}
                  className="px-6 py-2 bg-muted text-foreground rounded-md font-medium transition-colors duration-200 hover:opacity-90"
                >
                  Cancel
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </>
  )
}

export default Profile
