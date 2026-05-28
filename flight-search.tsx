"use client"

import { useState, useEffect } from "react"
import { format, parseISO } from "date-fns"
import { Card, CardContent, CardDescription, CardHeader, CardTitle, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert"
import { Plane, Calendar, AlertCircle, ArrowRight, Clock, Info } from "lucide-react"
import type { FlightData } from "@/app/api/flights/route"
import { generateDirectMockFlights } from "@/lib/direct-mock-flights"
import SeatSelection from "@/components/seat-selection"
import type { SelectedSeat } from "@/types/seat"
import { useCurrency } from "@/contexts/currency-context"

interface FlightSearchProps {
  destination: string
  date: string
  onSelectFlight?: (flight: FlightData, selectedSeats?: SelectedSeat[]) => void
}

export default function FlightSearch({ destination, date, onSelectFlight }: FlightSearchProps) {
  const [flights, setFlights] = useState<FlightData[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [infoMessage, setInfoMessage] = useState<string | null>(null)
  const [selectedFlight, setSelectedFlight] = useState<FlightData | null>(null)
  const [activeTab, setActiveTab] = useState("outbound")
  const [showSeatSelection, setShowSeatSelection] = useState(false)
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([])

  const { format: formatCurrency, convertFromUSD } = useCurrency()

const baseFlightPrice = 299.99
  const seatTotalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)
  const totalPrice = baseFlightPrice + seatTotalPrice

  useEffect(() => {
    const fetchFlights = async () => {
      try {
        setLoading(true)
        setError(null)
        setInfoMessage(null)

        // Create a controller to abort the fetch if it takes too long
        const controller = new AbortController()
        const timeoutId = setTimeout(() => controller.abort(), 10000) // 10 second timeout

        try {
          const response = await fetch(`/api/flights?date=${date}&destination=${encodeURIComponent(destination)}`, {
            signal: controller.signal,
          })

          clearTimeout(timeoutId)

          // Check if response is OK
          if (!response.ok) {
            throw new Error(`Failed to fetch flight data: ${response.status} ${response.statusText}`)
          }

          // Get the content type
          const contentType = response.headers.get("content-type")
          if (!contentType || !contentType.includes("application/json")) {
            // If not JSON, use mock data instead
            console.warn(`API returned non-JSON content: ${contentType}`)
            const mockFlights = await fetchMockFlights()
            setFlights(mockFlights)
            setInfoMessage("Using historical flight data (API returned non-JSON response)")
            return
          }

          // Try to parse the JSON
          let data
          try {
            const text = await response.text()
            // Check if the response starts with HTML
            if (text.trim().startsWith("<!DOCTYPE") || text.trim().startsWith("<html")) {
              console.warn("API returned HTML instead of JSON")
              const mockFlights = await fetchMockFlights()
              setFlights(mockFlights)
              setInfoMessage("Using historical flight data (API returned HTML)")
              return
            }

            // Parse the JSON
            data = JSON.parse(text)
          } catch (e: unknown) {
            const parseErr = e as Error
            console.error("JSON parse error:", e)
            const mockFlights = await fetchMockFlights()
            setFlights(mockFlights)
            setInfoMessage(`Using historical flight data (JSON parse error: ${parseErr.message})`)
            return
          }

          if (data.error) {
            setError(data.error)
            setFlights([])
          } else {
            setFlights(data.data || [])

            // Check if we're using mock data
            if (data._info) {
              setInfoMessage(data._info)
            }
          }
        } catch (error: unknown) {
        const err = error as Error
        if (err.name === "AbortError") {
          console.warn("Fetch aborted due to timeout")
          const mockFlights = await fetchMockFlights()
          setFlights(mockFlights)
          setInfoMessage("Using historical flight data (request timeout)")
        } else {
          throw err
          }
        }
      } catch (error: unknown) {
      const err = error as Error
      console.error("Error fetching flights:", err)
      setError(err.message || "An unexpected error occurred")

        // Fallback to mock data
        try {
           const mockFlights = await fetchMockFlights()
        setFlights(mockFlights)
        setInfoMessage(`Using historical flight data (${err.message})`)
      } catch (mockError: unknown) {
        const fallbackErr = mockError as Error
        console.error("Error generating mock flights:", fallbackErr)
        setFlights([])
        }
      } finally {
        setLoading(false)
      }
    }

    // Helper function to fetch mock flights directly
    const fetchMockFlights = async () => {
      try {
        // First try to get mock flights from the API
        const response = await fetch(
          `/api/flights?date=${date}&destination=${encodeURIComponent(destination)}&mock=true`,
          { signal: AbortSignal.timeout(5000) }, // 5 second timeout
        )

        if (!response.ok) {
          throw new Error(`API returned status ${response.status}`)
        }

        const contentType = response.headers.get("content-type")
        if (!contentType || !contentType.includes("application/json")) {
          throw new Error("API returned non-JSON content")
        }

        const text = await response.text()
        if (text.trim().startsWith("<!DOCTYPE") || text.trim().startsWith("<html")) {
          throw new Error("API returned HTML instead of JSON")
        }

        const data = JSON.parse(text)
        return data.data || []
      } catch (error) {
        console.warn("Error fetching mock flights from API, using direct mock generator:", error)

        // If the API call fails, use the direct mock generator
        return generateDirectMockFlights(destination, date)
      }
    }

    if (destination && date) {
      fetchFlights()
    }
  }, [destination, date])

  const handleSelectFlight = (flight: FlightData) => {
    setSelectedFlight(flight)
    setShowSeatSelection(true)
  }

  const handleSeatSelectionComplete = (seats: SelectedSeat[]) => {
    setSelectedSeats(seats)
    setShowSeatSelection(false)

    if (onSelectFlight && selectedFlight) {
      onSelectFlight(selectedFlight, seats)
    }
  }

  const handleSeatSelectionCancel = () => {
    setShowSeatSelection(false)
  }

  // Format time from ISO string to readable format (e.g., "10:30 AM")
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

  // Calculate flight duration in hours and minutes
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

  // Get return date (7 days after departure by default)
  const getReturnDate = () => {
    try {
      if (!date || typeof date !== "string") {
        return new Date().toISOString().split("T")[0]
      }

      const departDate = parseISO(date)
      if (isNaN(departDate.getTime())) {
        return new Date().toISOString().split("T")[0]
      }

      const returnDate = new Date(departDate)
      returnDate.setDate(returnDate.getDate() + 7)
      return format(returnDate, "yyyy-MM-dd")
    } catch (error) {
      console.error("Error getting return date:", error)
      return new Date().toISOString().split("T")[0]
    }
  }

  // If seat selection is active, show the seat selection component
  const passengerCount = 4
  if (showSeatSelection && selectedFlight) {
    return (
      <SeatSelection
        flight={selectedFlight}
        onComplete={handleSeatSelectionComplete}
        onCancel={handleSeatSelectionCancel}
        passengerCount={passengerCount}
      />
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle className="flex items-center">
          <Plane className="h-5 w-5 mr-2" />
          Flight Options
        </CardTitle>
        <CardDescription>Select flights for your trip to {destination}</CardDescription>
      </CardHeader>
      <CardContent>
        

        <Tabs defaultValue="outbound" value={activeTab} onValueChange={setActiveTab}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="outbound">Outbound Flight</TabsTrigger>
            <TabsTrigger value="return">Return Flight</TabsTrigger>
          </TabsList>

          <TabsContent value="outbound" className="space-y-4">
            <div className="flex items-center text-sm text-muted-foreground mb-4">
              <Calendar className="h-4 w-4 mr-2" />
              <span>
                Departure Date: {(() => {
                  try {
                    const parsedDate = parseISO(date)
                    return isNaN(parsedDate.getTime())
                      ? format(new Date(), "MMMM d, yyyy")
                      : format(parsedDate, "MMMM d, yyyy")
                  } catch (error) {
                    return format(new Date(), "MMMM d, yyyy")
                  }
                })()}
              </span>
            </div>

            {loading ? (
              <FlightSkeleton />
            ) : error ? (
              <Alert variant="destructive">
                <AlertCircle className="h-4 w-4" />
                <AlertTitle>Error</AlertTitle>
                <AlertDescription>{error}</AlertDescription>
              </Alert>
            ) : flights.length === 0 ? (
              <Alert>
                <AlertCircle className="h-4 w-4" />
                <AlertDescription>
                  No flights found for this date and destination. Try a different date or destination.
                </AlertDescription>
              </Alert>
            ) : (
              <div className="space-y-4">
                {flights.slice(0, 5).map((flight, index) => (
                  <Card
                    key={index}
                    className={`overflow-hidden transition-colors ${selectedFlight === flight ? "border-primary" : ""}`}
                  >
                    <CardContent className="p-4">
                      <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                        <div className="flex flex-col md:flex-row md:items-center gap-4">
                          <div className="flex-shrink-0">
                            <div className="font-bold text-lg">{flight.airline.name}</div>
                            <div className="text-sm text-muted-foreground">Flight {flight.flight.iata}</div>
                          </div>

                          <div className="flex items-center gap-2 md:gap-4">
                            <div className="text-center">
                              <div className="font-bold">{formatTime(flight.departure.scheduled)}</div>
                              <div className="text-sm text-muted-foreground">{flight.departure.iata}</div>
                            </div>

                            <div className="flex flex-col items-center mx-2">
                              <div className="text-xs text-muted-foreground">
                                {calculateDuration(flight.departure.scheduled, flight.arrival.scheduled)}
                              </div>
                              <div className="relative w-16 md:w-24">
                                <div className="absolute top-1/2 w-full h-px bg-muted-foreground/30"></div>
                                <ArrowRight className="absolute top-1/2 right-0 h-3 w-3 -translate-y-1/2 text-muted-foreground" />
                              </div>
                              <div className="text-xs text-muted-foreground mt-1">Direct</div>
                            </div>

                            <div className="text-center">
                              <div className="font-bold">{formatTime(flight.arrival.scheduled)}</div>
                              <div className="text-sm text-muted-foreground">{flight.arrival.iata}</div>
                            </div>
                          </div>
                        </div>

                        <div className="flex items-center justify-between md:justify-end gap-4">
                          <div className="flex items-center gap-2">
                            {flight.departure.delay && flight.departure.delay > 0 && (
                              <Badge variant="outline" className="text-orange-500 border-orange-500">
                                <Clock className="h-3 w-3 mr-1" />
                                {flight.departure.delay}m delay
                              </Badge>
                            )}
                            {getStatusBadge(flight.flight_status)}
                          </div>
                          <Button
                            onClick={() => handleSelectFlight(flight)}
                            variant={selectedFlight === flight ? "default" : "outline"}
                          >
                            {selectedFlight === flight && selectedSeats.length > 0
                              ? `Selected (${selectedSeats.length} seat${selectedSeats.length > 1 ? "s" : ""})`
                              : selectedFlight === flight
                                ? "Selected"
                                : "Select"}
                          </Button>
                        </div>
                      </div>

                      {/* Additional flight details */}
                      {selectedFlight === flight && (
                        <div className="mt-4 pt-4 border-t text-sm">
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                            <div>
                              <div className="text-muted-foreground">Departure</div>
                              <div>{flight.departure.airport}</div>
                              {flight.departure.terminal && <div>Terminal {flight.departure.terminal}</div>}
                            </div>
                            <div>
                              <div className="text-muted-foreground">Arrival</div>
                              <div>{flight.arrival.airport}</div>
                              {flight.arrival.terminal && <div>Terminal {flight.arrival.terminal}</div>}
                            </div>
                            <div>
                              <div className="text-muted-foreground">Aircraft</div>
                              <div>{flight.aircraft.iata || "N/A"}</div>
                            </div>
                            <div>
                              <div className="text-muted-foreground">Price</div>
                              <div className="font-semibold">
                                   {formatCurrency(convertFromUSD(totalPrice))}
                              </div>

                          </div>

                          {selectedSeats.length > 0 && (
                            <div className="mt-3 pt-3 border-t">
                              <div className="text-muted-foreground mb-2">Selected Seats</div>
                              <div className="flex flex-wrap gap-2">
                                {selectedSeats.map((seat) => (
                                  <Badge key={seat.id} variant="outline" className="bg-primary/10">
                                    {seat.row}
                                    {seat.column}
                                    {seat.price > 0 && ` (+${formatCurrency(convertFromUSD(seat.price))})`}
                                  </Badge>
                                ))}
                              </div>
                            </div>
                          )}

                          <div className="mt-3">
                            <Button
                              variant="outline"
                              size="sm"
                              onClick={() => setShowSeatSelection(true)}
                              className="mt-2"
                            >
                              {selectedSeats.length > 0 ? "Change Seats" : "Select Seats"}
                            </Button>
                          </div>
                        </div>
                        </div>
                      )}
                    </CardContent>
                  </Card>
                ))}
              </div>
            )}
          </TabsContent>

          <TabsContent value="return" className="space-y-4">
            <div className="flex items-center text-sm text-muted-foreground mb-4">
              <Calendar className="h-4 w-4 mr-2" />
              <span>
                Return Date: {(() => {
                  try {
                    const returnDate = getReturnDate()
                    const parsedDate = parseISO(returnDate)
                    return isNaN(parsedDate.getTime())
                      ? format(new Date(), "MMMM d, yyyy")
                      : format(parsedDate, "MMMM d, yyyy")
                  } catch (error) {
                    return format(new Date(), "MMMM d, yyyy")
                  }
                })()}
              </span>
            </div>

            <Alert>
              <AlertDescription>Return flights will be available closer to your travel date.</AlertDescription>
            </Alert>
          </TabsContent>
        </Tabs>
      </CardContent>
      <CardFooter className="flex justify-between">
        <div className="text-sm text-muted-foreground">
          {selectedFlight ? "Flight selected" : "Select a flight to continue"}
        </div>
        {selectedFlight && (
          <Button size="sm" onClick={() => setActiveTab("return")}>
            Continue to Return Flight
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}

function FlightSkeleton() {
  return (
    <div className="space-y-4">
      {[1, 2, 3].map((i) => (
        <Card key={i} className="overflow-hidden">
          <CardContent className="p-4">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div className="flex flex-col md:flex-row md:items-center gap-4">
                <Skeleton className="h-10 w-32" />
                <div className="flex items-center gap-4">
                  <Skeleton className="h-8 w-16" />
                  <Skeleton className="h-4 w-24" />
                  <Skeleton className="h-8 w-16" />
                </div>
              </div>
              <div className="flex items-center gap-4">
                <Skeleton className="h-6 w-20" />
                <Skeleton className="h-9 w-24" />
              </div>
            </div>
          </CardContent>
        </Card>
      ))}
    </div>
  )
}
