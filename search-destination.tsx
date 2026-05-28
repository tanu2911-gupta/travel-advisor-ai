"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Calendar } from "@/components/ui/calendar"
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover"
import { format } from "date-fns"
import { CalendarIcon, Search } from "lucide-react"

export default function SearchDestination() {
  const router = useRouter()
  const [destination, setDestination] = useState("")
  const [tripDuration, setTripDuration] = useState("7")
  const [date, setDate] = useState<Date | undefined>(new Date())

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault()
    if (!destination) return

    const searchParams = new URLSearchParams({
      destination,
      duration: tripDuration,
      date: date ? format(date, "yyyy-MM-dd") : "",
    })

    router.push(`/itinerary?${searchParams.toString()}`)
  }

  return (
    <Card id="search" className="w-full">
      <CardHeader>
        <CardTitle>Plan Your Perfect Trip</CardTitle>
        <CardDescription>Enter your destination and preferences to get a personalized itinerary.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSearch} className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-2">
            <label htmlFor="destination" className="text-sm font-medium">
              Destination
            </label>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                id="destination"
                placeholder="City, Country"
                className="pl-9"
                value={destination}
                onChange={(e) => setDestination(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <label htmlFor="duration" className="text-sm font-medium">
              Trip Duration
            </label>
            <Select value={tripDuration} onValueChange={setTripDuration}>
              <SelectTrigger id="duration">
                <SelectValue placeholder="Select duration" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="3">3 days</SelectItem>
                <SelectItem value="5">5 days</SelectItem>
                <SelectItem value="7">7 days</SelectItem>
                <SelectItem value="10">10 days</SelectItem>
                <SelectItem value="14">14 days</SelectItem>
              </SelectContent>
            </Select>
          </div>

          <div className="space-y-2">
            <label htmlFor="date" className="text-sm font-medium">
              Start Date
            </label>
            <Popover>
              <PopoverTrigger asChild>
                <Button id="date" variant="outline" className="w-full justify-start text-left font-normal">
                  <CalendarIcon className="mr-2 h-4 w-4" />
                  {date ? format(date, "PPP") : <span>Pick a date</span>}
                </Button>
              </PopoverTrigger>
              <PopoverContent className="w-auto p-0">
                <Calendar mode="single" selected={date} onSelect={setDate} initialFocus />
              </PopoverContent>
            </Popover>
          </div>

          <div className="flex items-end">
            <Button type="submit" className="w-full">
              Generate Itinerary
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  )
}
