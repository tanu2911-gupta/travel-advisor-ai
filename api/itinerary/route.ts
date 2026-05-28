import { NextResponse } from "next/server"
import { generateItinerary } from "@/lib/itinerary"

export async function POST(request: Request) {
  try {
    const body = await request.json()
    const { destination, duration } = body

    if (!destination) {
      return NextResponse.json({ error: "Destination is required" }, { status: 400 })
    }

    const parsedDuration = Number.parseInt(duration || "3", 10)

    const itinerary = await generateItinerary(destination, parsedDuration)

    return NextResponse.json(itinerary)
  } catch (error) {
    console.error("Error generating itinerary:", error)
    return NextResponse.json({ error: "Failed to generate itinerary" }, { status: 500 })
  }
}
