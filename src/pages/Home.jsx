import { Link } from "react-router-dom"
import DestinationCard from "../components/travel/DestinationCard"
import PackageCard from "../components/travel/PackageCard"
import { destinations } from "../data/destinations"
import { packages } from "../data/packages"

function Home() {
  const featuredDestinations = destinations.slice(0, 3)
  const featuredPackages = packages.slice(0, 3)

  return (
    <>
      {/* <div className="bg-red-500 text-white p-4">TEST</div> */}
      
      {/* Hero Section */}
      <section className="py-12 sm:py-20 bg-gradient-to-br from-primary/10 to-secondary/10 rounded-lg mb-16">
        <div className="text-center max-w-3xl mx-auto px-4">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-foreground mb-4 text-balance">
            Explore the World with <span className="text-primary">TravelHub</span>
          </h1>
          <p className="text-lg sm:text-xl text-muted-foreground mb-8 text-balance">
            Discover amazing destinations, book incredible packages, and manage your trips all in one place.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              to="/destinations"
              className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-semibold transition-colors duration-200 hover:opacity-90 active:scale-95"
            >
              Explore Destinations
            </Link>
            <Link
              to="/packages"
              className="px-8 py-3 bg-secondary text-secondary-foreground rounded-lg font-semibold transition-colors duration-200 hover:opacity-90 active:scale-95"
            >
              View Packages
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Popular Destinations</h2>
          <Link to="/destinations" className="text-primary font-semibold hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredDestinations.map((destination) => (
            <DestinationCard key={destination.id} destination={destination} />
          ))}
        </div>
      </section>

      {/* Featured Packages */}
      <section className="mb-16">
        <div className="flex justify-between items-center mb-8">
          <h2 className="text-3xl sm:text-4xl font-bold text-foreground">Featured Packages</h2>
          <Link to="/packages" className="text-primary font-semibold hover:underline">
            View All →
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {featuredPackages.map((pkg) => (
            <PackageCard key={pkg.id} pkg={pkg} />
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 bg-primary text-primary-foreground rounded-lg text-center">
        <h2 className="text-3xl sm:text-4xl font-bold mb-4">Ready to Plan Your Adventure?</h2>
        <p className="text-lg mb-8 opacity-90">Book your dream trip today and start creating memories.</p>
        <Link
          to="/bookings"
          className="inline-block px-8 py-3 bg-accent text-accent-foreground rounded-lg font-semibold transition-colors duration-200 hover:opacity-90 active:scale-95"
        >
          Book Now
        </Link>
      </section>
    </>
  )
}

export default Home
