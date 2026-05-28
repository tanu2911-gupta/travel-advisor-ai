import { NextResponse } from "next/server"
import { generateMockFlights } from "@/lib/mock-flights"

export interface FlightData {
  flight_date: string
  flight_status: string
  departure: {
    airport: string
    timezone: string
    iata: string
    icao: string
    terminal: string | null
    gate: string | null
    delay: number | null
    scheduled: string
    estimated: string
    actual: string | null
    estimated_runway: null
    actual_runway: null
  }
  arrival: {
    airport: string
    timezone: string
    iata: string
    icao: string
    terminal: string | null
    gate: string | null
    baggage: string | null
    delay: number | null
    scheduled: string
    estimated: string
    actual: string | null
    estimated_runway: null
    actual_runway: null
  }
  airline: {
    name: string
    iata: string
    icao: string
  }
  flight: {
    number: string
    iata: string
    icao: string
  }
  aircraft: {
    registration: string | null
    iata: string | null
    icao: string | null
    icao24: string | null
  }
  live: null
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const from = searchParams.get("from")
    const to = searchParams.get("to")
    const date = searchParams.get("date")
    const destination = searchParams.get("destination")

    if (!date) {
      return NextResponse.json({ error: "Date parameter is required" }, { status: 400 })
    }

    if (!(from && to) && !destination) {
      return NextResponse.json({ error: "Either from/to or destination parameters are required" }, { status: 400 })
    }

    const apiKey = process.env.AVIATION_STACK_API_KEY
    if (!apiKey) {
      console.warn("AVIATION_STACK_API_KEY environment variable is not defined, using mock data")

      // Use the correct function name from mock-flights.ts
       const mockFlights = generateMockFlights((destination ?? to) ?? "", date ?? "")
       return NextResponse.json({
        data: mockFlights,
        _info: "Using mock flight data (API key not configured in environment variables)",
      })
    }

    try {
      // In a real app, you would use the API key to fetch real flight data
      // For this demo, we'll still use mock data but log that we have the API key
      console.log(`Using Aviation Stack API key: ${apiKey.substring(0, 3)}...`)

      // Use the correct function name from mock-flights.ts
const mockFlights = generateMockFlights((destination ?? to) ?? "", date ?? "")
      return NextResponse.json({
        data: mockFlights,
        _info: "Using mock flight data (API integration not fully implemented)",
      })
    } catch (error) {
      console.error("Error fetching flight data:", error)
      // Fallback to mock data on error
const mockFlights = generateMockFlights((destination ?? to) ?? "", date ?? "")
      return NextResponse.json({
        data: mockFlights,
_info: `Using mock flight data (API error: ${(error as Error).message})`
      })
    }
  } catch (error) {
    console.error("Error in flights API route:", error)
    return NextResponse.json({ error: "Failed to fetch flight data" }, { status: 500 })
  }
}
