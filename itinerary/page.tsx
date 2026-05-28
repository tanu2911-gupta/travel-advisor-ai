import { Suspense } from "react"
import RestaurantRecommendations, {
  RestaurantRecommendationsSkeleton,
} from "@/components/restaurant-recommendations"
import ItineraryClient from "./itinerary-client"

interface PageProps {
  searchParams: Promise<{
    destination?: string
    duration?: string
    date?: string
  }>
}

export default async function ItineraryPage({ searchParams }: PageProps) {
  const params = await searchParams

  const destination = params.destination || "Paris"
const rawDuration = params.duration
const duration =
  rawDuration && !isNaN(Number(rawDuration)) ? Number(rawDuration) : 3
  const date = params.date || new Date().toISOString().split("T")[0]

  const destinationToCountry: Record<string, string> = {
    Paris: "France",
    Rome: "Italy",
    Tokyo: "Japan",
    "New York City": "United States",
    Bali: "Indonesia",
  }

  const country = destinationToCountry[destination] || "Unknown"
  const destinationId = destination.toLowerCase().replace(/\s+/g, "-")

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 space-y-12">
        <Suspense fallback={<RestaurantRecommendationsSkeleton />}>
          <RestaurantRecommendations destination={destination} country={country} />
        </Suspense>

        <ItineraryClient
          destination={destination}
          country={country}
          date={date}
          duration={duration}
          destinationId={destinationId}
        />
      </div>
    </main>
  )
}
