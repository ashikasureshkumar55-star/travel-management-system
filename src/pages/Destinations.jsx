"use client"

import { useState } from "react"
import DestinationCard from "../components/travel/DestinationCard"
import { destinations } from "../data/destinations"

function Destinations() {
  const [searchTerm, setSearchTerm] = useState("")
  const [priceFilter, setPriceFilter] = useState(200)

  const filteredDestinations = destinations.filter((dest) => {
    const matchesSearch =
      dest.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      dest.country.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPrice = dest.pricePerDay <= priceFilter
    return matchesSearch && matchesPrice
  })

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Explore Destinations</h1>
        <p className="text-lg text-muted-foreground">Discover amazing places around the world</p>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Search */}
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-foreground mb-2">
              Search Destination
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search by name or country..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
          </div>

          {/* Price Range */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-foreground mb-2">
              Max Price per Day: ${priceFilter}
            </label>
            <input
              id="price"
              type="range"
              min="0"
              max="200"
              value={priceFilter}
              onChange={(e) => setPriceFilter(Number(e.target.value))}
              className="w-full"
            />
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredDestinations.length} of {destinations.length} destinations
        </p>
      </div>

      {/* Destinations Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredDestinations.map((destination) => (
          <DestinationCard key={destination.id} destination={destination} />
        ))}
      </div>

      {filteredDestinations.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No destinations found matching your criteria.</p>
        </div>
      )}
    </>
  )
}

export default Destinations
