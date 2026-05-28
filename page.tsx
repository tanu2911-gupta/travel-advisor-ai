import { Suspense } from "react"
import HeroWithImage from "@/components/hero-with-image"
import LocationBasedRecommendations from "@/components/location-based-recommendations"
import SearchDestination from "@/components/search-destination"
import PopularDestinations from "@/components/popular-destinations"
import { Skeleton } from "@/components/ui/skeleton"
import { debugEnvironmentVariables } from "@/lib/env-debug"

// Debug environment variables on the server
debugEnvironmentVariables()

export default function HomePage() {
  return (
    <main className="min-h-screen">
      <HeroWithImage />
      <div className="container mx-auto px-4 py-12 space-y-16">
        <SearchDestination />

        <section className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Recommendations For You</h2>
          <Suspense fallback={<RecommendationsSkeleton />}>
            <LocationBasedRecommendations />
          </Suspense>
        </section>

        <section className="space-y-6">
          <h2 className="text-3xl font-bold tracking-tight">Popular Destinations</h2>
          <PopularDestinations />
        </section>
      </div>
    </main>
  )
}

function RecommendationsSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {Array(3)
        .fill(0)
        .map((_, i) => (
          <div key={i} className="rounded-lg overflow-hidden border bg-card text-card-foreground shadow">
            <Skeleton className="h-48 w-full" />
            <div className="p-4 space-y-2">
              <Skeleton className="h-6 w-3/4" />
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-2/3" />
            </div>
          </div>
        ))}
    </div>
  )
}
