import { NextResponse } from "next/server"

// Simple in-memory cache for images
// In a production app, you would use a more robust caching solution
const imageCache: Record<string, { data: any; timestamp: number }> = {}
const CACHE_DURATION = 7 * 24 * 60 * 60 * 1000 // 7 days in milliseconds

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url)
    const query = searchParams.get("query")

    if (!query) {
      return NextResponse.json({ error: "Query parameter is required" }, { status: 400 })
    }

    // Check if we have a cached response for this query
    if (imageCache[query] && Date.now() - imageCache[query].timestamp < CACHE_DURATION) {
      console.log(`Using cached image data for query: ${query}`)
      return NextResponse.json(imageCache[query].data)
    }

    console.log("Fetching images for query:", query)

    // Always use placeholder images
    const placeholderData = {
      photos: [generatePlaceholderImage(query)],
      _info: "Using placeholder images",
    }

    // Cache the placeholder data
    imageCache[query] = { data: placeholderData, timestamp: Date.now() }

    return NextResponse.json(placeholderData)
  } catch (error) {
    console.error("Error in images API route:", error)
    return NextResponse.json(
      {
        error: "Failed to fetch images",
        photos: [generatePlaceholderImage("error")],
      },
      { status: 500 },
    )
  }
}

// Generate a placeholder image object that matches Pexels API structure
function generatePlaceholderImage(query: string) {
  const width = 1200
  const height = 800

  return {
    id: Date.now(),
    width,
    height,
    url: `/placeholder.svg?height=${height}&width=${width}&text=${encodeURIComponent(query)}`,
    photographer: "Placeholder",
    photographer_url: "#",
    photographer_id: 0,
    avg_color: "#404040",
    src: {
      original: `/placeholder.svg?height=${height}&width=${width}&text=${encodeURIComponent(query)}`,
      large2x: `/placeholder.svg?height=${height}&width=${width}&text=${encodeURIComponent(query)}`,
      large: `/placeholder.svg?height=${height}&width=${width}&text=${encodeURIComponent(query)}`,
      medium: `/placeholder.svg?height=${Math.floor(height / 2)}&width=${Math.floor(width / 2)}&text=${encodeURIComponent(query)}`,
      small: `/placeholder.svg?height=${Math.floor(height / 4)}&width=${Math.floor(width / 4)}&text=${encodeURIComponent(query)}`,
      portrait: `/placeholder.svg?height=${height}&width=${Math.floor(width * 0.8)}&text=${encodeURIComponent(query)}`,
      landscape: `/placeholder.svg?height=${Math.floor(height * 0.8)}&width=${width}&text=${encodeURIComponent(query)}`,
      tiny: `/placeholder.svg?height=${Math.floor(height / 8)}&width=${Math.floor(width / 8)}&text=${encodeURIComponent(query)}`,
    },
    liked: false,
    alt: `Placeholder image for ${query}`,
  }
}
