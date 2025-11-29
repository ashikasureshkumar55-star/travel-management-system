function DestinationCard({ destination }) {
  return (
    <div className="bg-card rounded-lg overflow-hidden shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200 border border-border">
      {/* Image */}
      <div className="relative h-48 sm:h-56 bg-muted overflow-hidden">
        <img
          src={destination.image || "/placeholder.svg?height=224&width=400&query=destination"}
          alt={destination.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute top-3 right-3 bg-accent text-accent-foreground px-3 py-1 rounded-full text-sm font-medium">
          ${destination.pricePerDay}/day
        </div>
      </div>

      {/* Content */}
      <div className="p-4 sm:p-6">
        <div className="mb-2">
          <h3 className="text-xl sm:text-2xl font-bold text-foreground">{destination.name}</h3>
          <p className="text-sm text-muted-foreground">{destination.country}</p>
        </div>

        <p className="text-sm text-muted-foreground mb-4 line-clamp-2">{destination.description}</p>

        {/* Rating */}
        <div className="flex items-center gap-2 mb-4">
          <div className="flex">{"⭐".repeat(Math.round(destination.rating))}</div>
          <span className="text-sm font-semibold text-foreground">{destination.rating}</span>
        </div>

        {/* Highlights */}
        <div className="mb-4">
          <p className="text-xs font-semibold text-muted-foreground mb-2">Highlights:</p>
          <div className="flex flex-wrap gap-2">
            {destination.highlights.map((highlight) => (
              <span key={highlight} className="text-xs bg-secondary/20 text-secondary px-2 py-1 rounded">
                {highlight}
              </span>
            ))}
          </div>
        </div>

        <p className="text-xs text-muted-foreground mb-4">
          Best time: <span className="font-semibold">{destination.bestTime}</span>
        </p>

        <button className="w-full bg-primary text-primary-foreground py-2 rounded-md font-medium transition-colors duration-200 hover:opacity-90">
          Explore
        </button>
      </div>
    </div>
  )
}

export default DestinationCard
