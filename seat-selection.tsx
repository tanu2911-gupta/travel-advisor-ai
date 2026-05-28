"use client"

import { useState, useEffect } from "react"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { Separator } from "@/components/ui/separator"
import { Info, AlertCircle, Check } from "lucide-react"
import { getSeatMap, getSeat } from "@/lib/seat-maps"
import type { SeatMap, SelectedSeat } from "@/types/seat"
import type { FlightData } from "@/app/api/flights/route"

interface SeatSelectionProps {
  flight: FlightData
  onComplete: (selectedSeats: SelectedSeat[]) => void
  onCancel: () => void
  passengerCount?: number
}

export default function SeatSelection({ flight, onComplete, onCancel, passengerCount = 1 }: SeatSelectionProps) {
  const [seatMap, setSeatMap] = useState<SeatMap | null>(null)
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([])
  const [activeSection, setActiveSection] = useState<string>("")
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)

  // Load the seat map when the component mounts
  useEffect(() => {
    try {
      const aircraftType = flight.aircraft.iata || "generic"
      const map = getSeatMap(flight.flight.iata, aircraftType)
      setSeatMap(map)

      // Set the first section as active by default
      if (map.sections.length > 0) {
        setActiveSection(map.sections[0].name)
      }

      setLoading(false)
    } catch (err) {
      console.error("Error loading seat map:", err)
      setError("Failed to load seat map. Please try again.")
      setLoading(false)
    }
  }, [flight])

  // Handle seat selection
  const handleSeatClick = (row: number, column: string) => {
    if (!seatMap) return

    const seat = getSeat(seatMap, row, column)
    if (!seat || !seat.available) return

    // Check if this seat is already selected
    const existingIndex = selectedSeats.findIndex((s) => s.id === seat.id)

    if (existingIndex >= 0) {
      // If already selected, remove it
      setSelectedSeats((prev) => prev.filter((s) => s.id !== seat.id))
    } else {
      // If not selected and we haven't reached the passenger limit, add it
      if (selectedSeats.length < passengerCount) {
        setSelectedSeats((prev) => [
          ...prev,
          {
            id: seat.id,
            row: seat.row,
            column: seat.column,
            price: seat.price,
            class: seat.class,
            passenger: `Passenger ${selectedSeats.length + 1}`,
          },
        ])
      } else if (passengerCount === 1) {
        // If only one passenger, replace the selection
        setSelectedSeats([
          {
            id: seat.id,
            row: seat.row,
            column: seat.column,
            price: seat.price,
            class: seat.class,
            passenger: "Passenger 1",
          },
        ])
      }
    }
  }

  // Calculate total price for selected seats
  const totalPrice = selectedSeats.reduce((sum, seat) => sum + seat.price, 0)

  // Get the current active section
  const currentSection = seatMap?.sections.find((section) => section.name === activeSection)

  // Render seat map for the current section
  const renderSeatMap = () => {
    if (!seatMap || !currentSection) return null

    return (
      <div className="flex flex-col items-center mt-6">
        {/* Aircraft diagram */}
        <div className="relative w-full max-w-3xl mb-8">
          <div className="bg-muted rounded-full h-10 w-full"></div>
          <div className="bg-muted h-[calc(100%-2.5rem)] w-full mt-2 rounded-b-lg"></div>
        </div>

        {/* Seat legend */}
        <div className="flex flex-wrap gap-4 mb-6 justify-center">
          <div className="flex items-center">
            <div className="w-6 h-6 bg-primary/20 rounded mr-2"></div>
            <span className="text-sm">Available</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-primary rounded mr-2"></div>
            <span className="text-sm">Selected</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-muted rounded mr-2"></div>
            <span className="text-sm">Unavailable</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-yellow-500/20 rounded mr-2"></div>
            <span className="text-sm">Premium</span>
          </div>
          <div className="flex items-center">
            <div className="w-6 h-6 bg-green-500/20 rounded mr-2"></div>
            <span className="text-sm">Exit Row</span>
          </div>
        </div>

        {/* Seat grid */}
        <div className="w-full overflow-x-auto pb-4">
          <div className="min-w-max">
            {/* Column headers */}
            <div className="flex justify-center mb-2">
              <div className="w-10"></div> {/* Row number spacer */}
              {currentSection.columns.map((column) => (
                <div key={column} className="w-10 text-center font-medium">
                  {column}
                </div>
              ))}
            </div>

            {/* Rows */}
            {currentSection.rows.map((row) => (
              <div key={row} className="flex items-center justify-center mb-2">
                <div className="w-10 text-right pr-2 font-medium text-sm">{row}</div>
                {currentSection.columns.map((column) => {
                  const seat = getSeat(seatMap, row, column)
                  const isSelected = selectedSeats.some((s) => s.id === `${row}${column}`)

                  // Determine seat class for styling
                  let seatClass = "bg-primary/20 hover:bg-primary/30 cursor-pointer"
                  if (!seat || !seat.available) {
                    seatClass = "bg-muted cursor-not-allowed"
                  } else if (isSelected) {
                    seatClass = "bg-primary text-primary-foreground"
                  } else if (seat.type === "premium") {
                    seatClass = "bg-yellow-500/20 hover:bg-yellow-500/30 cursor-pointer"
                  } else if (seat.type === "exit") {
                    seatClass = "bg-green-500/20 hover:bg-green-500/30 cursor-pointer"
                  }

                  // Add a gap for aisle
                  const isAisle = column === "C" || column === "D" || column === "G"
                  const aisleClass = isAisle ? "mr-4" : ""

                  return (
                    <div
                      key={column}
                      className={`w-10 h-10 rounded flex items-center justify-center text-sm ${seatClass} ${aisleClass}`}
                      onClick={() => seat && seat.available && handleSeatClick(row, column)}
                      title={
                        seat
                          ? `${row}${column} - ${seat.type} seat${seat.price > 0 ? ` (+$${seat.price})` : ""}`
                          : `${row}${column} - unavailable`
                      }
                    >
                      {isSelected && <Check className="h-4 w-4" />}
                    </div>
                  )
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    )
  }

  if (loading) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Loading Seat Map...</CardTitle>
          <CardDescription>Please wait while we load the seat map for your flight.</CardDescription>
        </CardHeader>
        <CardContent className="flex justify-center py-8">
          <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"></div>
        </CardContent>
      </Card>
    )
  }

  if (error) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Error Loading Seat Map</CardTitle>
          <CardDescription>We encountered a problem loading the seat map.</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert variant="destructive">
            <AlertCircle className="h-4 w-4" />
            <AlertDescription>{error}</AlertDescription>
          </Alert>
        </CardContent>
        <CardFooter>
          <Button onClick={onCancel}>Go Back</Button>
        </CardFooter>
      </Card>
    )
  }

  if (!seatMap) {
    return (
      <Card>
        <CardHeader>
          <CardTitle>Seat Map Unavailable</CardTitle>
          <CardDescription>The seat map for this flight is currently unavailable.</CardDescription>
        </CardHeader>
        <CardContent>
          <Alert>
            <Info className="h-4 w-4" />
            <AlertDescription>
              Seat selection is not available for this flight. Seats will be assigned at check-in.
            </AlertDescription>
          </Alert>
        </CardContent>
        <CardFooter>
          <Button onClick={() => onComplete([])}>Continue Without Seat Selection</Button>
        </CardFooter>
      </Card>
    )
  }

  return (
    <Card className="w-full">
      <CardHeader>
        <CardTitle>Select Your Seat</CardTitle>
        <CardDescription>
          Flight {flight.flight.iata} | {flight.airline.name} | {seatMap.aircraft}
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-6">
        {/* Section tabs */}
        <Tabs value={activeSection} onValueChange={setActiveSection}>
          <TabsList className="grid grid-cols-2 md:grid-cols-4">
            {seatMap.sections.map((section) => (
              <TabsTrigger key={section.name} value={section.name}>
                {section.name}
              </TabsTrigger>
            ))}
          </TabsList>

          {seatMap.sections.map((section) => (
            <TabsContent key={section.name} value={section.name}>
              {renderSeatMap()}
            </TabsContent>
          ))}
        </Tabs>

        <Separator />

        {/* Selected seats summary */}
        <div>
          <h3 className="font-medium mb-2">
            Selected Seats ({selectedSeats.length}/{passengerCount})
          </h3>
          {selectedSeats.length === 0 ? (
            <p className="text-sm text-muted-foreground">No seats selected. Click on an available seat to select it.</p>
          ) : (
            <div className="space-y-2">
              {selectedSeats.map((seat) => (
                <div key={seat.id} className="flex justify-between items-center p-2 bg-muted/50 rounded">
                  <div className="flex items-center">
                    <Badge variant="outline" className="mr-2">
                      {seat.row}
                      {seat.column}
                    </Badge>
                    <span className="text-sm">{seat.passenger}</span>
                  </div>
                  <div className="text-sm">{seat.price > 0 ? `+$${seat.price.toFixed(2)}` : "Included"}</div>
                </div>
              ))}

              {totalPrice > 0 && (
                <div className="flex justify-between font-medium mt-4">
                  <span>Total seat fee:</span>
                  <span>${totalPrice.toFixed(2)}</span>
                </div>
              )}
            </div>
          )}
        </div>

        {/* Info about seat selection */}
        <Alert>
          <Info className="h-4 w-4" />
          <AlertDescription>
            Exit row seats have extra legroom but require you to assist in case of emergency. Seat selection fees are
            non-refundable.
          </AlertDescription>
        </Alert>
      </CardContent>

      <CardFooter className="flex justify-between">
        <Button variant="outline" onClick={onCancel}>
          Cancel
        </Button>
        <Button onClick={() => onComplete(selectedSeats)} disabled={selectedSeats.length === 0 && passengerCount > 0}>
          {selectedSeats.length === 0 ? "Skip Seat Selection" : "Confirm Seats"}
        </Button>
      </CardFooter>
    </Card>
  )
}
