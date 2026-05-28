import { getPopularDestinations } from "@/lib/recommendations"
import DestinationCardWithImages from "@/components/destination-card-with-images"

export default async function PopularDestinations() {
  const destinations = await getPopularDestinations()

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {destinations.map((destination) => (
        <DestinationCardWithImages key={destination.id} destination={destination} />
      ))}
    </div>
  )
}
