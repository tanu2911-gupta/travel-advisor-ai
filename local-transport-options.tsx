"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  ExternalLink,
  Info,
  Bus,
  Train,
  CarTaxiFrontIcon as Taxi,
  Bike,
  Ship,
  Map,
  Clock,
  DollarSign,
} from "lucide-react"
import { getLocalTransportOptions } from "@/lib/local-transport"
import type { LocalTransportData, TransportOption } from "@/types/local-transport"
import { useCurrency } from "@/contexts/currency-context"

interface LocalTransportOptionsProps {
  destination: string
  country: string
}

export default function LocalTransportOptions({ destination, country }: LocalTransportOptionsProps) {
  const [transportData, setTransportData] = useState<LocalTransportData | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [activeTab, setActiveTab] = useState<string>("")
  const { convertFromUSD, format } = useCurrency()

  useEffect(() => {
    const fetchTransportData = async () => {
      try {
        setLoading(true)
        setError(null)

        const data = await getLocalTransportOptions(destination, country)
        setTransportData(data)

        // Set the first transport option as active by default
        if (data.transportOptions.length > 0) {
          setActiveTab(data.transportOptions[0].id)
        }
      } catch (error) {
        console.error("Error fetching transport data:", error)
        setError("Failed to load transport options. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchTransportData()
  }, [destination, country])

  // Get icon for transport type
  const getTransportIcon = (type: TransportOption["type"]) => {
    switch (type) {
      case "bus":
        return <Bus className="h-5 w-5" />
      case "train":
      case "subway":
        return <Train className="h-5 w-5" />
      case "taxi":
        return <Taxi className="h-5 w-5" />
      case "ferry":
        return <Ship className="h-5 w-5" />
      case "bike":
      case "scooter":
        return <Bike className="h-5 w-5" />
      case "walk":
        return <Map className="h-5 w-5" />
      default:
        return <Map className="h-5 w-5" />
    }
  }

  // Get price range display
  const getPriceRangeDisplay = (priceRange: string) => {
    const dollars = priceRange.length
    return (
      <div className="flex">
        {Array(4)
          .fill(0)
          .map((_, i) => (
            <DollarSign
              key={i}
              className={`h-4 w-4 ${i < dollars ? "text-primary" : "text-muted-foreground opacity-30"}`}
            />
          ))}
      </div>
    )
  }

  if (loading) {
    return <LocalTransportSkeleton />
  }

  if (error) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  if (!transportData || transportData.transportOptions.length === 0) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>No transport information available for this destination.</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <h2 className="text-2xl font-bold">Local Transportation</h2>
        <p className="text-muted-foreground">{transportData.overview}</p>
      </div>

      {transportData.travelCard && (
        <Card className="bg-primary/5 border-primary/20">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Info className="h-5 w-5 mr-2 text-primary" />
              Recommended Travel Card
            </CardTitle>
            <CardDescription>Save money with this travel card option</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg">{transportData.travelCard.name}</h3>
                <p className="text-sm text-muted-foreground">{transportData.travelCard.description}</p>
                <div className="flex items-center mt-2 text-sm">
                  <Clock className="h-4 w-4 mr-1 text-muted-foreground" />
                  <span>Valid for: {transportData.travelCard.duration}</span>
                </div>
                <div className="text-sm mt-1">
                  <span className="text-muted-foreground">Where to get: </span>
                  <span>{transportData.travelCard.whereToGet}</span>
                </div>
              </div>
              <div className="text-center">
                <div className="text-sm text-muted-foreground">Price</div>
                <div className="text-2xl font-bold">{format(convertFromUSD(transportData.travelCard.price))}</div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 h-auto">
          {transportData.transportOptions.map((option) => (
            <TabsTrigger key={option.id} value={option.id} className="flex items-center gap-2 py-2">
              {getTransportIcon(option.type)}
              <span className="hidden md:inline">{option.name}</span>
              <span className="md:hidden">{option.type.charAt(0).toUpperCase() + option.type.slice(1)}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        {transportData.transportOptions.map((option) => (
          <TabsContent key={option.id} value={option.id} className="space-y-4 mt-4">
            <div className="flex flex-col md:flex-row gap-6">
              {option.imageUrl && (
                <div className="md:w-1/3">
                  <div className="relative h-48 md:h-full rounded-lg overflow-hidden">
                    <Image
                      src={option.imageUrl || "/placeholder.svg"}
                      alt={option.name}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              )}

              <div className={option.imageUrl ? "md:w-2/3" : "w-full"}>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-xl font-bold">{option.name}</h3>
                    <p className="text-muted-foreground">{option.description}</p>
                  </div>
                  <Badge variant="outline" className="ml-2">
                    {option.type.charAt(0).toUpperCase() + option.type.slice(1)}
                  </Badge>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                  <div>
                    <div className="text-sm font-medium">Price Range</div>
                    <div className="flex items-center mt-1">{getPriceRangeDisplay(option.priceRange)}</div>
                  </div>

                  {option.frequency && (
                    <div>
                      <div className="text-sm font-medium">Frequency</div>
                      <div className="text-sm mt-1">{option.frequency}</div>
                    </div>
                  )}

                  {option.operatingHours && (
                    <div>
                      <div className="text-sm font-medium">Operating Hours</div>
                      <div className="text-sm mt-1">{option.operatingHours}</div>
                    </div>
                  )}

                  {option.routes && option.routes.length > 0 && (
                    <div>
                      <div className="text-sm font-medium">Popular Routes</div>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {option.routes.map((route, index) => (
                          <Badge key={index} variant="secondary" className="text-xs">
                            {route}
                          </Badge>
                        ))}
                      </div>
                    </div>
                  )}
                </div>

                {option.tips && option.tips.length > 0 && (
                  <div className="mt-4">
                    <Separator className="my-2" />
                    <div className="text-sm font-medium">Travel Tips</div>
                    <ul className="list-disc list-inside text-sm mt-1 space-y-1">
                      {option.tips.map((tip, index) => (
                        <li key={index}>{tip}</li>
                      ))}
                    </ul>
                  </div>
                )}

                {option.website && (
                  <div className="mt-4">
                    <Button variant="outline" size="sm" asChild>
                      <a href={option.website} target="_blank" rel="noopener noreferrer">
                        <ExternalLink className="h-4 w-4 mr-2" />
                        Visit Official Website
                      </a>
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </TabsContent>
        ))}
      </Tabs>
    </div>
  )
}

function LocalTransportSkeleton() {
  return (
    <div className="space-y-6">
      <div className="space-y-2">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-4 w-full" />
        <Skeleton className="h-4 w-full" />
      </div>

      <Skeleton className="h-40 w-full rounded-lg" />

      <div className="grid grid-cols-4 gap-2">
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
        <Skeleton className="h-10 w-full" />
      </div>

      <div className="flex gap-6">
        <Skeleton className="h-48 w-1/3 rounded-lg" />
        <div className="w-2/3 space-y-4">
          <Skeleton className="h-6 w-48" />
          <Skeleton className="h-4 w-full" />
          <div className="grid grid-cols-2 gap-4">
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
            <Skeleton className="h-16 w-full" />
          </div>
        </div>
      </div>
    </div>
  )
}
