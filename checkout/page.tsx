"use client"

import type React from "react"

import { useState, useEffect } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import { useAuth } from "@/contexts/auth-context"
import { useCurrency } from "@/contexts/currency-context"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Separator } from "@/components/ui/separator"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Calendar, MapPin, User, Plane } from "lucide-react"
import FlightSearch from "@/components/flight-search"
import FlightDetails from "@/components/flight-details"
import CurrencyConverter from "@/components/currency-converter"
import type { FlightData } from "@/app/api/flights/route"
import type { SelectedSeat } from "@/types/seat"
import { parseISO, format as formatDate } from "date-fns"


export default function CheckoutPage() {
  const searchParams = useSearchParams()
  const router = useRouter()
  const { user } = useAuth()
const { convertFromUSD, format: formatCurrency } = useCurrency()
  const [isProcessing, setIsProcessing] = useState(false)
  const [selectedFlight, setSelectedFlight] = useState<FlightData | null>(null)
  const [selectedSeats, setSelectedSeats] = useState<SelectedSeat[]>([])

  // Check if user is logged in
  useEffect(() => {
    if (!user && typeof window !== "undefined") {
      router.push(`/login?redirectTo=${encodeURIComponent(window.location.pathname + window.location.search)}`)
    }
  }, [user, router, searchParams])

  // Get itinerary details from URL params
  const itineraryId = searchParams.get("itineraryId") || ""
  const destination = searchParams.get("destination") || "Unknown Destination"
  const duration = Number.parseInt(searchParams.get("duration") || "0", 10)
  const startDate = searchParams.get("startDate") || new Date().toISOString().split("T")[0]

  // Base prices in USD
  const basePrice = 99.99
  const totalPrice = basePrice * duration
  const taxAmount = totalPrice * 0.08
  const flightPrice = selectedFlight ? 299.99 : 0

  // Calculate seat prices (in USD)
  const seatPrice = selectedSeats.reduce((total, seat) => total + seat.price, 0)

  // Calculate grand total (in USD)
  const grandTotal = totalPrice + taxAmount + flightPrice + seatPrice

  const handleSelectFlight = (flight: FlightData, seats: SelectedSeat[] = []) => {
    setSelectedFlight(flight)
    setSelectedSeats(seats)
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setIsProcessing(true)

    // Simulate payment processing
    setTimeout(() => {
      // Generate a receipt ID
      const receiptId = `REC-${Date.now().toString().slice(-8)}`

      // Navigate to receipt page - passing USD amounts
      router.push(
        `/receipt?receiptId=${receiptId}&destination=${encodeURIComponent(destination)}&duration=${duration}&startDate=${startDate}&amount=${grandTotal.toFixed(2)}`,
      )
    }, 2000)
  }

  if (!user) {
    return null // Don't render anything until redirect happens
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-4">
          <div>
            <h1 className="text-3xl font-bold mb-2">Checkout</h1>
            <p className="text-muted-foreground">Complete your booking</p>
          </div>
          <div className="mt-4 md:mt-0">
            <CurrencyConverter />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Order Summary */}
          <Card className="lg:col-span-1">
            <CardHeader>
              <CardTitle>Order Summary</CardTitle>
              <CardDescription>Itinerary details and pricing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <div className="flex items-center">
                  <MapPin className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span className="font-medium">{destination}</span>
                </div>
                <div className="flex items-center">
                  <Calendar className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>
                {duration} days starting {formatDate(parseISO(startDate), "MMMM d, yyyy")}
                  </span>
                </div>
                <div className="flex items-center">
                  <User className="h-4 w-4 mr-2 text-muted-foreground" />
                  <span>{user.name}</span>
                </div>
                {selectedFlight && (
                  <div className="flex items-center">
                    <Plane className="h-4 w-4 mr-2 text-muted-foreground" />
                    <span>Flight {selectedFlight.flight.iata}</span>
                  </div>
                )}
                {selectedSeats.length > 0 && (
                  <div className="mt-2 ml-6">
                    <span className="text-sm text-muted-foreground">Selected seats: </span>
                    <span className="text-sm">
                      {selectedSeats.map((seat) => `${seat.row}${seat.column}`).join(", ")}
                    </span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Base Price</span>
                  <span>
                    {formatCurrency(convertFromUSD(grandTotal))}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Subtotal</span>
                  <span>{formatCurrency(convertFromUSD(totalPrice))}</span>
                </div>
                {selectedFlight && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Flight</span>
                    <span>{formatCurrency(convertFromUSD(grandTotal))}
</span>
                  </div>
                )}
                {selectedSeats.length > 0 && seatPrice > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Seat Selection</span>
                    <span>{formatCurrency(convertFromUSD(seatPrice))}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Tax (8%)</span>
                  <span>{formatCurrency(convertFromUSD(taxAmount))}</span>
                </div>
                <Separator />
                <div className="flex justify-between font-bold">
                  <span>Total</span>
                  <span>{formatCurrency(convertFromUSD(grandTotal))}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Form */}
          <Card className="lg:col-span-2">
            <CardHeader>
              <CardTitle>Payment Details</CardTitle>
              <CardDescription>Enter your payment information</CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="card">
                <TabsList className="grid w-full grid-cols-2">
                  <TabsTrigger value="card">Credit Card</TabsTrigger>
                  <TabsTrigger value="paypal">PayPal</TabsTrigger>
                </TabsList>
                <TabsContent value="card">
                  <form onSubmit={handleSubmit} className="space-y-6 mt-4">
                    <div className="space-y-4">
                      <div className="grid grid-cols-1 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="name">Cardholder Name</Label>
                          <Input id="name" placeholder="John Doe" defaultValue={user.name} required />
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="card-number">Card Number</Label>
                          <Input id="card-number" placeholder="4111 1111 1111 1111" required />
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                          <div className="space-y-2">
                            <Label htmlFor="expiry">Expiry Date</Label>
                            <Input id="expiry" placeholder="MM/YY" required />
                          </div>
                          <div className="space-y-2">
                            <Label htmlFor="cvc">CVC</Label>
                            <Input id="cvc" placeholder="123" required />
                          </div>
                        </div>
                      </div>

                      <Separator />

                      <div className="space-y-2">
                        <Label htmlFor="email">Email Address</Label>
                        <Input
                          id="email"
                          type="email"
                          placeholder="john@example.com"
                          defaultValue={user.email}
                          required
                        />
                      </div>
                    </div>

                    <Button type="submit" className="w-full" disabled={isProcessing}>
                      {isProcessing ? "Processing..." : `Pay ${formatCurrency(convertFromUSD(grandTotal))}`}
                    </Button>
                  </form>
                </TabsContent>
                <TabsContent value="paypal">
                  <div className="mt-4 space-y-4">
                    <p className="text-muted-foreground">You will be redirected to PayPal to complete your payment.</p>
                    <Button onClick={handleSubmit} className="w-full" disabled={isProcessing}>
                      {isProcessing ? "Processing..." : "Continue to PayPal"}
                    </Button>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
            <CardFooter className="text-sm text-muted-foreground">
              Your payment information is secure and encrypted.
            </CardFooter>
          </Card>
        </div>

        {/* Flight Selection */}
        <div className="mt-8">
          <h2 className="text-2xl font-bold mb-4">Add a Flight</h2>
          {selectedFlight ? (
            <div className="space-y-4">
              <FlightDetails flight={selectedFlight} />
              <Button variant="outline" onClick={() => setSelectedFlight(null)}>
                Change Flight
              </Button>
            </div>
          ) : (
            <FlightSearch destination={destination} date={startDate} onSelectFlight={handleSelectFlight} />
          )}
        </div>
      </div>
    </main>
  )
}
