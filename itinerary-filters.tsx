"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Slider } from "@/components/ui/slider"
import {
  User,
  Users,
  Heart,
  Briefcase,
  Compass,
  Mountain,
  Palmtree,
  UtensilsCrossed,
  DollarSign,
  Building2,
  Plane,
} from "lucide-react"

export interface ItineraryFilters {
  travelType: string[]
  budget: number
  interests: string[]
}

interface ItineraryFiltersProps {
  filters: ItineraryFilters
  onChange: (filters: ItineraryFilters) => void
}

export default function ItineraryFilters({ filters, onChange }: ItineraryFiltersProps) {
  const [isExpanded, setIsExpanded] = useState(false)

  const travelTypes = [
    { id: "solo", label: "Solo", icon: <User className="h-4 w-4" /> },
    { id: "couple", label: "Couple", icon: <Heart className="h-4 w-4" /> },
    { id: "family", label: "Family", icon: <Users className="h-4 w-4" /> },
    { id: "business", label: "Business", icon: <Briefcase className="h-4 w-4" /> },
  ]

  const interestOptions = [
    { id: "adventure", label: "Adventure", icon: <Mountain className="h-4 w-4" /> },
    { id: "culture", label: "Culture", icon: <Building2 className="h-4 w-4" /> },
    { id: "relaxation", label: "Relaxation", icon: <Palmtree className="h-4 w-4" /> },
    { id: "food", label: "Food", icon: <UtensilsCrossed className="h-4 w-4" /> },
    { id: "sightseeing", label: "Sightseeing", icon: <Compass className="h-4 w-4" /> },
  ]

  const budgetLabels = ["Budget", "Moderate", "Luxury"]

  const toggleTravelType = (type: string) => {
    const newTypes = filters.travelType.includes(type)
      ? filters.travelType.filter((t) => t !== type)
      : [...filters.travelType, type]

    onChange({ ...filters, travelType: newTypes })
  }

  const toggleInterest = (interest: string) => {
    const newInterests = filters.interests.includes(interest)
      ? filters.interests.filter((i) => i !== interest)
      : [...filters.interests, interest]

    onChange({ ...filters, interests: newInterests })
  }

  const handleBudgetChange = (value: number[]) => {
    onChange({ ...filters, budget: value[0] })
  }

  const getActiveFiltersCount = () => {
    let count = 0
    if (filters.travelType.length > 0) count++
    if (filters.interests.length > 0) count++
    if (filters.budget !== 1) count++ // If not default (moderate)
    return count
  }

  return (
    <Card className="mb-6">
      <CardContent className="p-4">
        <div className="flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <Plane className="h-5 w-5 text-primary" />
            <h3 className="font-medium">Customize Your Itinerary</h3>
            {getActiveFiltersCount() > 0 && (
              <Badge variant="secondary" className="ml-2">
                {getActiveFiltersCount()} active
              </Badge>
            )}
          </div>
          <Button variant="ghost" size="sm" onClick={() => setIsExpanded(!isExpanded)}>
            {isExpanded ? "Hide Filters" : "Show Filters"}
          </Button>
        </div>

        {isExpanded && (
          <div className="space-y-6">
            <div className="space-y-2">
              <h4 className="text-sm font-medium">Travel Type</h4>
              <div className="flex flex-wrap gap-2">
                {travelTypes.map((type) => (
                  <Badge
                    key={type.id}
                    variant={filters.travelType.includes(type.id) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleTravelType(type.id)}
                  >
                    {type.icon}
                    <span className="ml-1">{type.label}</span>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Budget</h4>
              <div className="px-2">
                <Slider defaultValue={[filters.budget]} max={2} step={1} onValueChange={handleBudgetChange} />
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  {budgetLabels.map((label, index) => (
                    <div
                      key={label}
                      className={`flex items-center ${filters.budget === index ? "font-medium text-primary" : ""}`}
                    >
                      {Array(index + 1)
                        .fill(0)
                        .map((_, i) => (
                          <DollarSign key={i} className="h-3 w-3" />
                        ))}
                      <span className="ml-1">{label}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="space-y-2">
              <h4 className="text-sm font-medium">Interests</h4>
              <div className="flex flex-wrap gap-2">
                {interestOptions.map((interest) => (
                  <Badge
                    key={interest.id}
                    variant={filters.interests.includes(interest.id) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => toggleInterest(interest.id)}
                  >
                    {interest.icon}
                    <span className="ml-1">{interest.label}</span>
                  </Badge>
                ))}
              </div>
            </div>

            <div className="flex justify-end">
              <Button
                variant="outline"
                size="sm"
                onClick={() => onChange({ travelType: [], budget: 1, interests: [] })}
              >
                Reset Filters
              </Button>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
