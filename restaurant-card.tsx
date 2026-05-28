"use client"

import Image from "next/image"
import { Card, CardContent, CardFooter } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { ExternalLink, MapPin, Star } from "lucide-react"
import type { Restaurant } from "@/types/restaurant"

interface RestaurantCardProps {
  restaurant: Restaurant
}

export default function RestaurantCard({ restaurant }: RestaurantCardProps) {
  // Generate price range display
  const priceRangeDisplay = restaurant.priceRange

  // Generate rating stars
  const ratingStars = Array(5)
    .fill(0)
    .map((_, i) => (
      <Star
        key={i}
        className={`h-4 w-4 ${
          i < Math.floor(restaurant.rating)
            ? "text-yellow-400 fill-yellow-400"
            : "text-gray-300"
        }`}
      />
    ))

  // Cuisine based image mapping
  const imageMap: Record<string, string> = {
    Mexican:
      "https://images.unsplash.com/photo-1600891964599-f61ba0e24092?w=800&q=80",
    Italian:
      "https://images.unsplash.com/photo-1594007654729-407eedc4be65?w=800&q=80",
    Chinese:
      "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=800&q=80",
    Café:
      "https://images.unsplash.com/photo-1509042239860-f550ce710b93?w=800&q=80",
    "Local Cuisine":
      "https://images.unsplash.com/photo-1551218808-94e220e084d2?w=800&q=80",
  }

  const imageUrl =
    restaurant.imageUrl ||
    imageMap[restaurant.cuisine] ||
    "https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80"

  return (
    <Card className="overflow-hidden h-full flex flex-col">
      <div className="relative h-48">
        <Image
          src={imageUrl}
          alt={restaurant.name}
          fill
          className="object-cover"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2">
          <Badge
            variant="secondary"
            className="bg-white/90 text-black dark:bg-black/90 dark:text-white"
          >
            {priceRangeDisplay}
          </Badge>
        </div>
      </div>

      <CardContent className="p-4 flex-grow">
        <div className="space-y-3">
          <div>
            <h3 className="font-semibold text-lg">{restaurant.name}</h3>
            <div className="flex items-center mt-1">
              <div className="flex mr-2">{ratingStars}</div>
              <span className="text-sm text-muted-foreground">
                {restaurant.rating.toFixed(1)}
              </span>
            </div>
          </div>

          <div className="flex items-start gap-1 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4 mt-0.5 flex-shrink-0" />
            <span>{restaurant.address}</span>
          </div>

          <Badge variant="outline" className="bg-primary/10">
            {restaurant.cuisine}
          </Badge>

          <p className="text-sm text-muted-foreground line-clamp-3">
            {restaurant.description}
          </p>

          {restaurant.mustTry && restaurant.mustTry.length > 0 && (
            <div className="space-y-1">
              <p className="text-sm font-medium">Must Try:</p>
              <div className="flex flex-wrap gap-1">
                {restaurant.mustTry.map((item, index) => (
                  <Badge key={index} variant="outline" className="bg-secondary/20">
                    {item}
                  </Badge>
                ))}
              </div>
            </div>
          )}
        </div>
      </CardContent>

      <CardFooter className="p-4 pt-0 mt-auto">
        {restaurant.website ? (
          <Button variant="outline" className="w-full" asChild>
            <a href={restaurant.website} target="_blank" rel="noopener noreferrer">
              <ExternalLink className="h-4 w-4 mr-2" />
              Visit Website
            </a>
          </Button>
        ) : (
          <Button
            variant="outline"
            onClick={() =>
              window.open(
                `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
                  restaurant.name + " " + restaurant.address
                )}`,
                "_blank"
              )
            }
          >
            View on Map
          </Button>
        )}
      </CardFooter>
    </Card>
  )
}