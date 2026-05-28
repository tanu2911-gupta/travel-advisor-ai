import { getRestaurantRecommendations } from "@/lib/restaurants"
import RestaurantCard from "@/components/restaurant-card"
import { Skeleton } from "@/components/ui/skeleton"

interface RestaurantRecommendationsProps {
  destination: string
  country: string
}

export default async function RestaurantRecommendations({ destination, country }: RestaurantRecommendationsProps) {
  const restaurants = await getRestaurantRecommendations(destination, country)

  if (!restaurants.length) {
    return (
      <div className="text-center py-8">
        <p className="text-muted-foreground">No restaurant recommendations available for this destination.</p>
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {restaurants.map((restaurant) => (
        <RestaurantCard key={restaurant.id} restaurant={restaurant} />
      ))}
    </div>
  )
}

export function RestaurantRecommendationsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(3)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="rounded-lg overflow-hidden border bg-card text-card-foreground shadow">
            <Skeleton className="h-48 w-full" />
            <div className="p-4 space-y-3">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-24" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
              <Skeleton className="h-10 w-full mt-4" />
            </div>
          </div>
        ))}
    </div>
  )
}
