import { getLocationRecommendations } from "@/lib/recommendations"
import DestinationCardWithImages from "@/components/destination-card-with-images"

export default async function LocationBasedRecommendations() {
  const recommendations = await getLocationRecommendations()

  if (!recommendations.length) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">
          Unable to get location-based recommendations. Try searching for a destination instead.
        </p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {recommendations.map((destination) => (
        <DestinationCardWithImages key={destination.id} destination={destination} />
      ))}
    </div>
  )
}
