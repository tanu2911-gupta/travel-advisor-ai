import { format, parseISO } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { Plane, Clock, Calendar, ArrowRight, MapPin, Info } from "lucide-react"
import type { FlightData } from "@/app/api/flights/route"
import { useCurrency } from "@/contexts/currency-context"

interface FlightDetailsProps {
  flight: FlightData
}

export default function FlightDetails({ flight }: FlightDetailsProps) {
  const { convertFromUSD, format: formatCurrency } = useCurrency()

  // Update the formatTime function with better error handling
  const formatTime = (timeString: string) => {
    try {
      if (!timeString || typeof timeString !== "string") {
        return "N/A"
      }
      // Ensure the string is a valid ISO format
      const date = parseISO(timeString)
      if (isNaN(date.getTime())) {
        return "N/A"
      }
      return format(date, "h:mm a")
    } catch (error) {
      console.error("Error formatting time:", error, timeString)
      return "N/A"
    }
  }

  // Update the formatDate function with better error handling
  const formatDate = (dateString: string) => {
    try {
      if (!dateString || typeof dateString !== "string") {
        return "N/A"
      }
      // Ensure the string is a valid ISO format
      const date = parseISO(dateString)
      if (isNaN(date.getTime())) {
        return "N/A"
      }
      return format(date, "EEEE, MMMM d, yyyy")
    } catch (error) {
      console.error("Error formatting date:", error, dateString)
      return "N/A"
    }
  }

  // Update the calculateDuration function with better error handling
  const calculateDuration = (departure: string, arrival: string) => {
    try {
      if (!departure || !arrival || typeof departure !== "string" || typeof arrival !== "string") {
        return "N/A"
      }

      const depDate = parseISO(departure)
      const arrDate = parseISO(arrival)

      if (isNaN(depDate.getTime()) || isNaN(arrDate.getTime())) {
        return "N/A"
      }

      const durationMs = arrDate.getTime() - depDate.getTime()
      if (durationMs < 0) {
        return "N/A"
      }

      const hours = Math.floor(durationMs / (1000 * 60 * 60))
      const minutes = Math.floor((durationMs % (1000 * 60 * 60)) / (1000 * 60))
      return `${hours}h ${minutes}m`
    } catch (error) {
      console.error("Error calculating duration:", error, departure, arrival)
      return "N/A"
    }
  }

  // Get status badge color based on flight status
  const getStatusBadge = (status: string) => {
    switch (status.toLowerCase()) {
      case "scheduled":
        return <Badge variant="outline">Scheduled</Badge>
      case "active":
        return (
          <Badge variant="default" className="bg-green-500">
            Active
          </Badge>
        )
      case "landed":
        return (
          <Badge variant="default" className="bg-blue-500">
            Landed
          </Badge>
        )
      case "cancelled":
        return <Badge variant="destructive">Cancelled</Badge>
      case "diverted":
        return (
          <Badge variant="default" className="bg-yellow-500">
            Diverted
          </Badge>
        )
      case "delayed":
        return (
          <Badge variant="default" className="bg-orange-500">
            Delayed
          </Badge>
        )
      default:
        return <Badge variant="outline">{status}</Badge>
    }
  }

  // Base flight price in USD
  const flightPrice = 299.99

  return (
    <Card>
      <CardHeader>
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="flex items-center">
              <Plane className="h-5 w-5 mr-2" />
              Flight Details
            </CardTitle>
            <CardDescription>
              {flight.airline.name} • Flight {flight.flight.iata}
            </CardDescription>
          </div>
          <div>{getStatusBadge(flight.flight_status)}</div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6">
        <div className="flex items-center justify-center">
          <div className="text-center">
            <div className="text-2xl font-bold">{formatTime(flight.departure.scheduled)}</div>
            <div className="text-lg">{flight.departure.iata}</div>
            <div className="text-sm text-muted-foreground">{flight.departure.airport}</div>
          </div>

          <div className="mx-4 md:mx-8 flex flex-col items-center">
            <div className="text-sm text-muted-foreground mb-2">
              {calculateDuration(flight.departure.scheduled, flight.arrival.scheduled)}
            </div>
            <div className="relative w-20 md:w-40">
              <div className="absolute top-1/2 w-full h-px bg-muted-foreground/30"></div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-primary"></div>
              <ArrowRight className="absolute top-1/2 right-0 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
            </div>
            <div className="text-xs text-muted-foreground mt-2">Direct Flight</div>
          </div>

          <div className="text-center">
            <div className="text-2xl font-bold">{formatTime(flight.arrival.scheduled)}</div>
            <div className="text-lg">{flight.arrival.iata}</div>
            <div className="text-sm text-muted-foreground">{flight.arrival.airport}</div>
          </div>
        </div>

        <Separator />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Departure</h3>
            <div className="space-y-1">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{formatDate(flight.departure.scheduled)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{formatTime(flight.departure.scheduled)}</span>
                {flight.departure.delay && flight.departure.delay > 0 && (
                  <Badge variant="outline" className="ml-2 text-orange-500 border-orange-500">
                    {flight.departure.delay}m delay
                  </Badge>
                )}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{flight.departure.airport}</span>
              </div>
              {flight.departure.terminal && (
                <div className="flex items-center">
                  <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>Terminal {flight.departure.terminal}</span>
                </div>
              )}
              {flight.departure.gate && (
                <div className="flex items-center">
                  <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>Gate {flight.departure.gate}</span>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-medium text-muted-foreground">Arrival</h3>
            <div className="space-y-1">
              <div className="flex items-center">
                <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{formatDate(flight.arrival.scheduled)}</span>
              </div>
              <div className="flex items-center">
                <Clock className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{formatTime(flight.arrival.scheduled)}</span>
                {flight.arrival.delay && flight.arrival.delay > 0 && (
                  <Badge variant="outline" className="ml-2 text-orange-500 border-orange-500">
                    {flight.arrival.delay}m delay
                  </Badge>
                )}
              </div>
              <div className="flex items-center">
                <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                <span>{flight.arrival.airport}</span>
              </div>
              {flight.arrival.terminal && (
                <div className="flex items-center">
                  <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>Terminal {flight.arrival.terminal}</span>
                </div>
              )}
              {flight.arrival.gate && (
                <div className="flex items-center">
                  <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>Gate {flight.arrival.gate}</span>
                </div>
              )}
              {flight.arrival.baggage && (
                <div className="flex items-center">
                  <Info className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>Baggage Claim {flight.arrival.baggage}</span>
                </div>
              )}
            </div>
          </div>
        </div>

        <Separator />

        <div className="space-y-2">
          <h3 className="text-sm font-medium text-muted-foreground">Aircraft Information</h3>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <div className="text-sm text-muted-foreground">Airline</div>
              <div>
                {flight.airline.name} ({flight.airline.iata})
              </div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Flight Number</div>
              <div>{flight.flight.iata}</div>
            </div>
            {flight.aircraft.registration && (
              <div>
                <div className="text-sm text-muted-foreground">Aircraft</div>
                <div>
                  {flight.aircraft.registration} ({flight.aircraft.iata || "N/A"})
                </div>
              </div>
            )}
            <div>
              <div className="text-sm text-muted-foreground">Status</div>
              <div>{flight.flight_status}</div>
            </div>
          </div>
        </div>

        <div className="mt-4 p-4 bg-muted/30 rounded-lg">
          <div className="flex justify-between items-center">
            <div>
              <div className="text-sm text-muted-foreground">Price</div>
              <div className="text-xl font-bold">{formatCurrency(convertFromUSD(flightPrice))}</div>
            </div>
            <div>
              <div className="text-sm text-muted-foreground">Booking Class</div>
              <div>Economy</div>
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
