"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import Image from "next/image"
import { format, parseISO } from "date-fns"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Calendar, MapPin, Clock, Plane } from "lucide-react"
import { getDestinationImage } from "@/lib/images"

interface BookedItinerary {
  id: string
  destination: string
  duration: number
  startDate: string
  endDate: string
  receiptId: string
  amount: string
  imageUrl?: string
}

export default function ItinerariesPage() {
  const [bookedItineraries, setBookedItineraries] = useState<BookedItinerary[]>([])
  const [loading, setLoading] = useState(true)
  const { user } = useAuth()

  useEffect(() => {
    // In a real app, this would fetch from an API or database
    // For demo purposes, we'll check localStorage and URL params
    const checkForBookings = async () => {
      setLoading(true)

      // Simulate API call
      setTimeout(async () => {
        // Check URL for new booking
        const urlParams = new URLSearchParams(window.location.search)
        const receiptId = urlParams.get("receiptId")

        if (receiptId) {
          const destination = urlParams.get("destination") || "Unknown Destination"

          // Fetch an image for the destination
          let imageUrl = "/placeholder.svg?height=400&width=600"
          try {
            imageUrl = await getDestinationImage(`${destination} travel landmark`)
          } catch (error) {
            console.error("Error fetching image:", error)
          }

          const newBooking: BookedItinerary = {
            id: `itin-${Date.now()}`,
            destination: destination,
            duration: Number.parseInt(urlParams.get("duration") || "0", 10),
            startDate: urlParams.get("startDate") || new Date().toISOString().split("T")[0],
            endDate: new Date(
              new Date(urlParams.get("startDate") || new Date()).getTime() +
                Number.parseInt(urlParams.get("duration") || "0", 10) * 24 * 60 * 60 * 1000,
            )
              .toISOString()
              .split("T")[0],
            receiptId: receiptId,
            amount: urlParams.get("amount") || "0.00",
            imageUrl: imageUrl,
          }

          // Add to existing bookings
          setBookedItineraries([newBooking])

          // Clear URL params
          window.history.replaceState({}, document.title, window.location.pathname)
        } else {
          // Add some sample itineraries for demo purposes if user is logged in
          if (user) {
            const sampleDestinations = ["Paris", "Tokyo", "New York", "Bali"]
            const sampleItineraries: BookedItinerary[] = []

            for (let i = 0; i < sampleDestinations.length; i++) {
              const destination = sampleDestinations[i]
              const duration = [3, 5, 7, 10][i % 4]
              const startDate = new Date()
              startDate.setDate(startDate.getDate() + 30 + i * 15)
              const endDate = new Date(startDate)
              endDate.setDate(endDate.getDate() + duration - 1)

              // Fetch an image for each destination
              let imageUrl = "/placeholder.svg?height=400&width=600"
              try {
                imageUrl = await getDestinationImage(`${destination} travel landmark`)
              } catch (error) {
                console.error("Error fetching image:", error)
              }

              sampleItineraries.push({
                id: `itin-sample-${i}`,
                destination,
                duration,
                startDate: startDate.toISOString().split("T")[0],
                endDate: endDate.toISOString().split("T")[0],
                receiptId: `REC-SAMPLE-${i}`,
                amount: (99.99 * duration * 1.08).toFixed(2),
                imageUrl,
              })
            }

            setBookedItineraries(sampleItineraries)
          }
        }

        setLoading(false)
      }, 1000)
    }

    checkForBookings()
  }, [user])

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">Your Itineraries</h1>
            <p className="text-muted-foreground">View and manage your travel plans</p>
          </div>
          <Button asChild className="mt-4 md:mt-0">
            <Link href="/destinations">
              <Plane className="mr-2 h-4 w-4" />
              Plan New Trip
            </Link>
          </Button>
        </div>

        {loading ? (
          <ItinerariesSkeleton />
        ) : bookedItineraries.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {bookedItineraries.map((itinerary) => (
              <Card key={itinerary.id} className="overflow-hidden flex flex-col h-full">
                <div className="relative h-48">
                  <Image
                    src={itinerary.imageUrl || "/placeholder.svg?height=400&width=600"}
                    alt={itinerary.destination}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <div className="absolute bottom-0 left-0 p-4 text-white">
                    <h2 className="text-xl font-bold">{itinerary.destination}</h2>
                    <div className="flex items-center text-sm mt-1">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>
                        {format(parseISO(itinerary.startDate), "MMM d")} -{" "}
                        {format(parseISO(itinerary.endDate), "MMM d, yyyy")}
                      </span>
                    </div>
                  </div>
                </div>

                <CardContent className="p-4 flex-grow">
                  <div className="flex flex-col space-y-3">
                    <div className="flex items-start justify-between">
                      <div className="flex items-center">
                        <Badge variant="outline" className="flex items-center">
                          <Clock className="h-3 w-3 mr-1" />
                          {itinerary.duration} days
                        </Badge>
                      </div>
                      <div className="text-right">
                        <span className="text-sm text-muted-foreground">Total</span>
                        <p className="font-semibold">${itinerary.amount}</p>
                      </div>
                    </div>

                    <div className="flex items-center text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4 mr-1 flex-shrink-0" />
                      <span>Explore the best of {itinerary.destination} with our curated itinerary</span>
                    </div>

                    <div className="text-sm">
                      <span className="text-muted-foreground">Receipt ID: </span>
                      <span className="font-mono">{itinerary.receiptId}</span>
                    </div>
                  </div>
                </CardContent>

                <CardFooter className="p-4 pt-0 flex justify-between gap-2">
                  <Button variant="outline" asChild className="flex-1">
                    <Link
                      href={`/receipt?receiptId=${itinerary.receiptId}&destination=${encodeURIComponent(itinerary.destination)}&duration=${itinerary.duration}&startDate=${itinerary.startDate}&amount=${itinerary.amount}`}
                    >
                      View Receipt
                    </Link>
                  </Button>
                  <Button asChild className="flex-1">
                    <Link
                      href={`/itinerary?destination=${encodeURIComponent(itinerary.destination)}&duration=${itinerary.duration}&date=${itinerary.startDate}`}
                    >
                      View Itinerary
                    </Link>
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="space-y-8">
            <div className="text-center p-12 border rounded-lg bg-muted/50">
              <div className="mx-auto w-16 h-16 mb-6 text-muted-foreground">
                <Plane className="w-16 h-16" />
              </div>
              <h2 className="text-2xl font-semibold mb-4">No itineraries yet</h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Start planning your next adventure by exploring our suggested destinations and creating personalized
                travel itineraries.
              </p>
              <Button asChild size="lg">
                <Link href="/destinations">Browse Destinations</Link>
              </Button>
            </div>
          </div>
        )}
      </div>
    </main>
  )
}

function ItinerariesSkeleton() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="overflow-hidden">
          <Skeleton className="h-48 w-full" />
          <CardContent className="p-4">
            <div className="space-y-3">
              <div className="flex justify-between">
                <Skeleton className="h-5 w-32" />
                <Skeleton className="h-5 w-16" />
              </div>
              <Skeleton className="h-4 w-full" />
              <Skeleton className="h-4 w-3/4" />
            </div>
          </CardContent>
          <CardFooter className="p-4 pt-0 flex justify-between gap-2">
            <Skeleton className="h-10 flex-1" />
            <Skeleton className="h-10 flex-1" />
          </CardFooter>
        </Card>
      ))}
    </div>
  )
}
