"use client"

import { useEffect, useState } from "react"
import { useSearchParams } from "next/navigation"
import Link from "next/link"
import { format, parseISO, addDays } from "date-fns"
import { useAuth } from "@/contexts/auth-context"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Separator } from "@/components/ui/separator"
import { Check, Download, Printer, Share2, Plane } from "lucide-react"

export default function ReceiptPage() {
  const searchParams = useSearchParams()
  const { user } = useAuth()
  const [isClient, setIsClient] = useState(false)

  // Get receipt details from URL params
  const receiptId = searchParams.get("receiptId") || "REC-00000000"
  const destination = searchParams.get("destination") || "Unknown Destination"
  const duration = Number.parseInt(searchParams.get("duration") || "0", 10)
  const startDate = searchParams.get("startDate") || new Date().toISOString().split("T")[0]
  const amount = searchParams.get("amount") || "0.00"
  const hasFlight = Number.parseFloat(amount) > 99.99 * duration * 1.08

  // Format dates
  const formattedStartDate = format(parseISO(startDate), "MMMM d, yyyy")
  const formattedEndDate = format(addDays(parseISO(startDate), duration - 1), "MMMM d, yyyy")

  // Current date for receipt
  const currentDate = format(new Date(), "MMMM d, yyyy")

  useEffect(() => {
    setIsClient(true)
  }, [])

  const handlePrint = () => {
    window.print()
  }

  const handleDownload = () => {
    // In a real app, this would generate a PDF
    alert("Downloading receipt...")
  }

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `Receipt for ${destination} Itinerary`,
        text: `My receipt for ${duration}-day trip to ${destination}`,
        url: window.location.href,
      })
    } else {
      alert("Sharing is not supported in your browser")
    }
  }

  if (!isClient) {
    return null // Prevent hydration errors
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-2xl">
        <Card className="border-2">
          <CardHeader className="text-center">
            <div className="mx-auto bg-green-100 dark:bg-green-900 rounded-full p-3 w-12 h-12 flex items-center justify-center mb-4">
              <Check className="h-6 w-6 text-green-600 dark:text-green-300" />
            </div>
            <CardTitle className="text-2xl">Payment Successful</CardTitle>
            <CardDescription>Your itinerary has been booked successfully</CardDescription>
          </CardHeader>

          <CardContent className="space-y-6">
            <div className="bg-muted/50 p-6 rounded-lg space-y-4">
              <div className="flex justify-between items-center">
                <h3 className="font-semibold text-lg">Receipt</h3>
                <span className="text-muted-foreground">{currentDate}</span>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Receipt ID</span>
                  <span className="font-mono">{receiptId}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Customer</span>
                  <span>{user?.name || "Guest"}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Email</span>
                  <span>{user?.email || "Not provided"}</span>
                </div>
                <Separator />
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Destination</span>
                  <span>{destination}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Duration</span>
                  <span>{duration} days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Dates</span>
                  <span>
                    {formattedStartDate} - {formattedEndDate}
                  </span>
                </div>
                {hasFlight && (
                  <div className="flex justify-between items-center">
                    <span className="text-muted-foreground">Flight</span>
                    <span className="flex items-center">
                      <Plane className="h-4 w-4 mr-1" />
                      Included
                    </span>
                  </div>
                )}
              </div>

              <Separator />

              <div className="flex justify-between font-bold">
                <span>Total Amount</span>
                <span>${amount}</span>
              </div>
            </div>

            <div className="text-center space-y-2">
              <p className="text-muted-foreground">A confirmation email has been sent to your email address.</p>
              <p className="text-sm text-muted-foreground">Please keep this receipt for your records.</p>
            </div>
          </CardContent>

          <CardFooter className="flex flex-col space-y-4">
            <div className="flex flex-wrap gap-2 justify-center w-full">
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

            <Button asChild variant="link">
              <Link href="/itineraries">View My Itineraries</Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </main>
  )
}
