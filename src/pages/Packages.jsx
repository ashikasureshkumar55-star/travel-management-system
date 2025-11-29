"use client"

import { useState } from "react"
import PackageCard from "../components/travel/PackageCard"
import { packages } from "../data/packages"

function Packages() {
  const [searchTerm, setSearchTerm] = useState("")
  const [priceFilter, setPriceFilter] = useState(2000)
  const [difficultyFilter, setDifficultyFilter] = useState("")

  const filteredPackages = packages.filter((pkg) => {
    const matchesSearch =
      pkg.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      pkg.destination.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesPrice = pkg.price <= priceFilter
    const matchesDifficulty = !difficultyFilter || pkg.difficulty === difficultyFilter
    return matchesSearch && matchesPrice && matchesDifficulty
  })

  return (
    <>
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-foreground mb-2">Travel Packages</h1>
        <p className="text-lg text-muted-foreground">Choose from our curated travel packages</p>
      </div>

      {/* Filters */}
      <div className="bg-card border border-border rounded-lg p-6 mb-8 shadow-sm">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Search */}
          <div>
            <label htmlFor="search" className="block text-sm font-medium text-foreground mb-2">
              Search Package
            </label>
            <input
              id="search"
              type="text"
              placeholder="Search by name or destination..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground placeholder-muted-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            />
          </div>

          {/* Price Range */}
          <div>
            <label htmlFor="price" className="block text-sm font-medium text-foreground mb-2">
              Max Price: ${priceFilter}
            </label>
            <input
              id="price"
              type="range"
              min="0"
              max="2000"
              value={priceFilter}
              onChange={(e) => setPriceFilter(Number(e.target.value))}
              className="w-full"
            />
          </div>

          {/* Difficulty */}
          <div>
            <label htmlFor="difficulty" className="block text-sm font-medium text-foreground mb-2">
              Difficulty Level
            </label>
            <select
              id="difficulty"
              value={difficultyFilter}
              onChange={(e) => setDifficultyFilter(e.target.value)}
              className="w-full px-4 py-2 border border-input rounded-md bg-background text-foreground focus:outline-none focus:ring-2 focus:ring-ring focus:border-transparent transition-colors duration-200"
            >
              <option value="">All Levels</option>
              <option value="Easy">Easy</option>
              <option value="Moderate">Moderate</option>
              <option value="Challenging">Challenging</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results Count */}
      <div className="mb-6">
        <p className="text-sm text-muted-foreground">
          Showing {filteredPackages.length} of {packages.length} packages
        </p>
      </div>

      {/* Packages Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredPackages.map((pkg) => (
          <PackageCard key={pkg.id} pkg={pkg} />
        ))}
      </div>

      {filteredPackages.length === 0 && (
        <div className="text-center py-12">
          <p className="text-lg text-muted-foreground">No packages found matching your criteria.</p>
        </div>
      )}
    </>
  )
}

export default Packages
