"use client"

import { useState, useEffect, Suspense } from "react"
import { generateItinerary } from "@/lib/itinerary"
import ItineraryView from "@/components/itinerary-view"
import ItineraryFilters, { type ItineraryFilters as FilterType } from "@/components/itinerary-filters"
import FlightSearch from "@/components/flight-search"
import LocalTransportOptions from "@/components/local-transport-options"
import TravelerReviews from "@/components/traveler-reviews"
import ExpenseTracker from "@/components/expense-tracker"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Skeleton } from "@/components/ui/skeleton"
import { Button } from "@/components/ui/button"
import { Utensils, Bus, MessageSquare, Wallet, RefreshCw } from "lucide-react"
import type { Itinerary } from "@/types/itinerary"

interface Props {
  destination: string
  country: string
  date: string
  duration: number
  destinationId: string
}

export default function ItineraryClient({
  destination,
  country,
  date,
  duration,
  destinationId,
}: Props) {
  const [filters, setFilters] = useState<FilterType>({
    travelType: [],
    budget: 1,
    interests: [],
  })

  const [itinerary, setItinerary] = useState<Itinerary | null>(null)
  const [isLoading, setIsLoading] = useState(true)

  useEffect(() => {
    const load = async () => {
      setIsLoading(true)
      const data = await generateItinerary(destination, duration, filters)
      setItinerary(data)
      setIsLoading(false)
    }
    load()
  }, [destination, duration, filters])

  const handleRefreshItinerary = async () => {
    setIsLoading(true)
    const data = await generateItinerary(destination, duration, filters)
    setItinerary(data)
    setIsLoading(false)
  }

  return (
    <>
      <ItineraryFilters filters={filters} onChange={setFilters} />

      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold">Your {destination} Itinerary</h1>
        <Button variant="outline" onClick={handleRefreshItinerary}>
          <RefreshCw className={`h-4 w-4 mr-2 ${isLoading ? "animate-spin" : ""}`} />
          Refresh Itinerary
        </Button>
      </div>

      {isLoading || !itinerary ? (
        <Skeleton className="h-96 w-full" />
      ) : (
        <ItineraryView itinerary={itinerary} startDate={date} />
      )}

      <Tabs defaultValue="transport">
        <TabsList>
          <TabsTrigger value="transport"><Bus className="h-4 w-4 mr-2" />Transport</TabsTrigger>
          <TabsTrigger value="reviews"><MessageSquare className="h-4 w-4 mr-2" />Reviews</TabsTrigger>
          <TabsTrigger value="expenses"><Wallet className="h-4 w-4 mr-2" />Expenses</TabsTrigger>
        </TabsList>

        <TabsContent value="transport">
          <LocalTransportOptions destination={destination} country={country} />
        </TabsContent>

        <TabsContent value="reviews">
          <TravelerReviews destinationId={destinationId} destinationName={destination} />
        </TabsContent>

        <TabsContent value="expenses">
          <ExpenseTracker />
        </TabsContent>
      </Tabs>

      <FlightSearch destination={destination} date={date} />
    </>
  )
}
