"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { format, addDays, parseISO } from "date-fns"
import { useRouter } from "next/navigation"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import {
  Clock,
  MapPin,
  Calendar,
  Share2,
  Download,
  Printer,
  CreditCard,
  Camera,
  Utensils,
  Ticket,
  Coffee,
  Sunrise,
  Sunset,
  AlertCircle,
} from "lucide-react"
import { getDestinationImage } from "@/lib/images"
import { Alert, AlertDescription } from "@/components/ui/alert"
import type { Itinerary } from "@/types/itinerary"

interface ItineraryViewProps {
  itinerary: Itinerary | null
  startDate: string
}

export default function ItineraryView({ itinerary, startDate }: ItineraryViewProps) {
  const [activeTab, setActiveTab] = useState(`day-1`)
  const [heroImage, setHeroImage] = useState<string | null>(null)
  const [dayImages, setDayImages] = useState<Record<number, string>>({})
  const [destination, setDestination] = useState<string | null>(null)
  const router = useRouter()

  // Handle case where itinerary is null or undefined
  if (!itinerary || !itinerary.days || !Array.isArray(itinerary.days)) {
    return (
      <Alert variant="destructive">
        <AlertCircle className="h-4 w-4 mr-2" />
        <AlertDescription>Unable to load itinerary. Please try refreshing the page.</AlertDescription>
      </Alert>
    )
  }

  useEffect(() => {
    if (itinerary && itinerary.destination) {
      setDestination(itinerary.destination)
    } else {
      setDestination(null)
    }
  }, [itinerary])

  // Fetch hero image for the destination
  useEffect(() => {
    let mounted = true
    let shouldFetchHeroImage = false

    if (destination) {
      shouldFetchHeroImage = true
    }

    const fetchHeroImage = async () => {
      if (!shouldFetchHeroImage) {
        setHeroImage(null)
        return
      }

      try {
        const imageUrl = await getDestinationImage(`${destination} skyline landmark`)
        if (mounted) {
          setHeroImage(imageUrl)
        }
      } catch (error) {
        console.error("Error fetching hero image:", error)
        if (mounted) {
          setHeroImage(null) // Set to null in case of error
        }
      }
    }

    fetchHeroImage()

    return () => {
      mounted = false
    }
  }, [destination])

  // Fetch images for each day's activities
  useEffect(() => {
    let mounted = true
    let shouldFetchDayImages = false

    if (itinerary && itinerary.days && Array.isArray(itinerary.days) && destination) {
      shouldFetchDayImages = true
    }

    const fetchDayImages = async () => {
      if (!shouldFetchDayImages) {
        setDayImages({})
        return
      }

      const images: Record<number, string> = {}

      for (const day of itinerary.days) {
        try {
          // Get an image related to the day's activities
          if (day.activities && day.activities.length > 0) {
            const mainActivity = day.activities[0]?.activity || ""
            const imageUrl = await getDestinationImage(`${destination} ${mainActivity}`)
            images[day.day] = imageUrl
          }
        } catch (error) {
          console.error(`Error fetching image for day ${day.day}:`, error)
        }
      }

      if (mounted) {
        setDayImages(images)
      }
    }

    fetchDayImages()

    return () => {
      mounted = false
    }
  }, [itinerary, destination])

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // In a real app, this would generate a PDF or other downloadable format
    alert("Downloading itinerary...")
  }

  const handleShare = () => {
    // In a real app, this would open a share dialog
    if (navigator.share) {
      navigator.share({
        title: `${itinerary.duration}-Day Itinerary for ${itinerary.destination}`,
        text: `Check out my ${itinerary.duration}-day itinerary for ${itinerary.destination}!`,
        url: window.location.href,
      })
    } else {
      alert("Sharing is not supported in your browser")
    }
  }

  const handleSelect = () => {
    // Navigate to the payment page with the itinerary details
    router.push(
      `/checkout?itineraryId=${itinerary.id}&destination=${encodeURIComponent(itinerary.destination)}&duration=${
        itinerary.duration
      }&startDate=${startDate}`,
    )
  }

  // Helper function to get icon for activity based on keywords
  const getActivityIcon = (activity: string) => {
    const activityLower = activity.toLowerCase()

    if (activityLower.includes("breakfast") || activityLower.includes("coffee")) {
      return <Coffee className="h-5 w-5" />
    } else if (
      activityLower.includes("lunch") ||
      activityLower.includes("dinner") ||
      activityLower.includes("restaurant") ||
      activityLower.includes("café")
    ) {
      return <Utensils className="h-5 w-5" />
    } else if (
      activityLower.includes("museum") ||
      activityLower.includes("gallery") ||
      activityLower.includes("visit")
    ) {
      return <Ticket className="h-5 w-5" />
    } else if (activityLower.includes("tour") || activityLower.includes("explore")) {
      return <Camera className="h-5 w-5" />
    } else if (activityLower.includes("morning") || activityLower.includes("sunrise")) {
      return <Sunrise className="h-5 w-5" />
    } else if (activityLower.includes("evening") || activityLower.includes("sunset")) {
      return <Sunset className="h-5 w-5" />
    }

    return <Clock className="h-5 w-5" />
  }

  // Safely parse the start date
  const parsedStartDate = (() => {
    try {
      const date = parseISO(startDate)
      return isNaN(date.getTime()) ? new Date() : date
    } catch (error) {
      console.error("Error parsing start date:", error)
      return new Date()
    }
  })()

  return (
    <div className="space-y-6">
      {/* Hero section with destination image */}
      <div className="relative rounded-xl overflow-hidden h-64 md:h-80">
        <Image
          src={heroImage || `/placeholder.svg?height=800&width=1200&text=${encodeURIComponent(itinerary.destination)}`}
          alt={itinerary.destination}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
        <div className="absolute bottom-0 left-0 p-6 text-white">
          <h1 className="text-3xl md:text-4xl font-bold">{itinerary.destination}</h1>
          <p className="text-lg mt-2">
            {itinerary.duration} days starting from {format(parsedStartDate, "MMMM d, yyyy")}
          </p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row md:justify-between md:items-center gap-4">
        <div className="flex flex-wrap gap-2">
          <Button variant="default" onClick={handleSelect}>
            <CreditCard className="h-4 w-4 mr-2" />
            Select & Book
          </Button>
          <Button variant="outline" size="sm" onClick={handlePrint}>
            <Printer className="h-4 w-4 mr-2" />
            Print
          </Button>
          <Button variant="outline" size="sm" onClick={handleDownload}>
            <Download className="h-4 w-4 mr-2" />
            Download
          </Button>
          <Button variant="outline" size="sm" onClick={handleShare}>
            <Share2 className="h-4 w-4 mr-2" />
            Share
          </Button>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 md:grid-cols-7 lg:w-auto">
          {itinerary.days.map((day) => (
            <TabsTrigger key={day.day} value={`day-${day.day}`}>
              Day {day.day}
            </TabsTrigger>
          ))}
        </TabsList>

        {itinerary.days.map((day) => (
          <TabsContent key={day.day} value={`day-${day.day}`} className="space-y-4">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-muted-foreground" />
              <span className="font-medium">{format(addDays(parsedStartDate, day.day - 1), "EEEE, MMMM d, yyyy")}</span>
            </div>

            {/* Day image */}
            <div className="relative rounded-lg overflow-hidden h-40 md:h-56">
              <Image
                src={dayImages[day.day] || `/placeholder.svg?height=600&width=1200&text=Day ${day.day}`}
                alt={`Day ${day.day} in ${itinerary.destination}`}
                fill
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <div className="absolute bottom-0 left-0 p-4 text-white">
                <h2 className="text-xl font-bold">Day {day.day} Highlights</h2>
                <p className="text-sm opacity-90">Explore the best of {itinerary.destination}</p>
              </div>
            </div>

            <div className="space-y-4">
              {day.activities && day.activities.length > 0 ? (
                day.activities.map((activity, index) => (
<Card
  key={index}
  onClick={() => {
    if (!activity.location) return

    const query = encodeURIComponent(
      `${activity.activity}, ${activity.location}, ${itinerary.destination}`
    )

    window.open(
      `https://www.google.com/maps/search/?api=1&query=${query}`,
      "_blank"
    )
  }}
  className={`overflow-hidden cursor-pointer transition hover:shadow-md ${
    activity.location ? "" : "pointer-events-none"
  }`}
>
                    <div className="flex flex-col md:flex-row">
                      {/* Activity icon */}
                      <div className="bg-muted p-6 flex items-center justify-center md:w-24">
                        <div className="rounded-full bg-primary/10 p-3 text-primary">
                          {getActivityIcon(activity.activity)}
                        </div>
                      </div>

                      <div className="flex-1">
                        <CardHeader className="pb-2">
                          <div className="flex justify-between items-start">
                            <div>
                              <CardTitle>{activity.activity}</CardTitle>
                              <CardDescription className="flex items-center mt-1">
                                <Clock className="h-4 w-4 mr-1" />
                                {activity.time}
                                {activity.location && (
                                  <>
                                    <span className="mx-2">•</span>
                                    <MapPin className="h-4 w-4 mr-1" />
                                    {activity.location}
                                  </>
                                )}
                              </CardDescription>
                            </div>
                          </div>
                        </CardHeader>
                        <CardContent>
                          <p className="text-sm text-muted-foreground">{activity.description}</p>
                        </CardContent>
                      </div>
                    </div>
                  </Card>
                ))
              ) : (
                <Alert>
                  <AlertCircle className="h-4 w-4 mr-2" />
                  <AlertDescription>
                    No activities found for this day. Try adjusting your filters or refreshing the itinerary.
                  </AlertDescription>
                </Alert>
              )}
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}
