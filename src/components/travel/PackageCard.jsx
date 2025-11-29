function PackageCard({ pkg }) {
  return (
    <div className="bg-card border border-border rounded-lg p-6 shadow-sm hover:shadow-md hover:border-primary/30 transition-all duration-200">
      <div className="relative h-40 bg-muted rounded-lg mb-4 overflow-hidden">
        <img
          src={pkg.image || "/placeholder.svg?height=160&width=400&query=package"}
          alt={pkg.name}
          className="w-full h-full object-cover"
        />
      </div>
      <h3 className="text-xl font-bold text-foreground mb-2">{pkg.name}</h3>
      <p className="text-sm text-muted-foreground mb-2">{pkg.destination}</p>
      <p className="text-sm text-muted-foreground mb-4">{pkg.description}</p>
      <div className="flex justify-between items-center mb-4">
        <div>
          <p className="text-xs text-muted-foreground">Difficulty</p>
          <p className="text-sm font-semibold text-foreground">{pkg.difficulty}</p>
        </div>
        <div>
          <p className="text-xs text-muted-foreground">Duration</p>
          <p className="text-sm font-semibold text-foreground">{pkg.duration} days</p>
        </div>
      </div>
      <div className="flex justify-between items-center">
        <span className="text-2xl font-bold text-accent">${pkg.price}</span>
        <button className="px-4 py-2 bg-primary text-primary-foreground rounded-md font-medium transition-colors duration-200 hover:opacity-90">
          View
        </button>
      </div>
    </div>
  )
}

export default PackageCard
