"use client"

import { useState, useEffect } from "react"
import Image from "next/image"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Skeleton } from "@/components/ui/skeleton"
import { Alert, AlertDescription } from "@/components/ui/alert"
import {
  Star,
  ThumbsUp,
  MessageSquare,
  Calendar,
  Filter,
  Info,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Search,
} from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { format, parseISO } from "date-fns"
import { getDestinationReviews, getReviewSummary, addReview } from "@/lib/reviews"
import { useAuth } from "@/contexts/auth-context"
import type { Review, ReviewSummary } from "@/types/review"

interface TravelerReviewsProps {
  destinationId: string
  destinationName: string
}

export default function TravelerReviews({ destinationId, destinationName }: TravelerReviewsProps) {
  const [reviews, setReviews] = useState<Review[]>([])
  const [summary, setSummary] = useState<ReviewSummary | null>(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  const [filter, setFilter] = useState<string>("all")
  const [sort, setSort] = useState<string>("newest")
  const [searchTerm, setSearchTerm] = useState<string>("")
  const [showAddReview, setShowAddReview] = useState(false)
  const [newReview, setNewReview] = useState({
    rating: 5,
    title: "",
    content: "",
    tags: [] as string[],
  })
  const { user } = useAuth()

  useEffect(() => {
    const fetchReviews = async () => {
      try {
        setLoading(true)
        setError(null)

        const reviewsData = await getDestinationReviews(destinationId)
        const summaryData = await getReviewSummary(destinationId)

        setReviews(reviewsData)
        setSummary(summaryData)
      } catch (error) {
        console.error("Error fetching reviews:", error)
        setError("Failed to load reviews. Please try again later.")
      } finally {
        setLoading(false)
      }
    }

    fetchReviews()
  }, [destinationId])

  const handleAddReview = async () => {
    if (!user) {
      alert("Please log in to add a review")
      return
    }

   try {
  const review = await addReview({
    userId: user.id,
    userName: user.name,
    userAvatar: user.avatar,
    destinationId,
    destinationName,
    rating: newReview.rating,
    title: newReview.title,
    content: newReview.content,
    tags: newReview.tags,
    isVerified: true, // ✅ Add this line
  })


      // Add the new review to the list
      setReviews([review, ...reviews])

      // Update the summary
      if (summary) {
        const newSummary = { ...summary }
        newSummary.totalReviews += 1
        newSummary.ratingDistribution[newReview.rating as 1 | 2 | 3 | 4 | 5] += 1
        newSummary.averageRating =
          (summary.averageRating * summary.totalReviews + newReview.rating) / newSummary.totalReviews
        newSummary.recommendationPercentage =
          ((newSummary.ratingDistribution[4] + newSummary.ratingDistribution[5]) / newSummary.totalReviews) * 100
        setSummary(newSummary)
      }

      // Reset the form
      setNewReview({
        rating: 5,
        title: "",
        content: "",
        tags: [],
      })

      // Close the dialog
      setShowAddReview(false)
    } catch (error) {
      console.error("Error adding review:", error)
      alert("Failed to add review. Please try again.")
    }
  }

  const handleTagToggle = (tag: string) => {
    if (newReview.tags.includes(tag)) {
      setNewReview({
        ...newReview,
        tags: newReview.tags.filter((t) => t !== tag),
      })
    } else {
      setNewReview({
        ...newReview,
        tags: [...newReview.tags, tag],
      })
    }
  }

  // Filter and sort reviews
  const filteredReviews = reviews
    .filter((review) => {
      // Apply rating filter
      if (filter !== "all" && review.rating !== Number.parseInt(filter)) {
        return false
      }

      // Apply search filter
      if (searchTerm) {
        const searchLower = searchTerm.toLowerCase()
        return (
          review.title.toLowerCase().includes(searchLower) ||
          review.content.toLowerCase().includes(searchLower) ||
          review.userName.toLowerCase().includes(searchLower) ||
          (review.tags && review.tags.some((tag) => tag.toLowerCase().includes(searchLower)))
        )
      }

      return true
    })
    .sort((a, b) => {
      // Apply sorting
      if (sort === "newest") {
        return new Date(b.date).getTime() - new Date(a.date).getTime()
      } else if (sort === "oldest") {
        return new Date(a.date).getTime() - new Date(b.date).getTime()
      } else if (sort === "highest") {
        return b.rating - a.rating
      } else if (sort === "lowest") {
        return a.rating - b.rating
      } else if (sort === "most_helpful") {
        return b.helpfulCount - a.helpfulCount
      }
      return 0
    })

  if (loading) {
    return <ReviewsSkeleton />
  }

  if (error) {
    return (
      <Alert>
        <Info className="h-4 w-4" />
        <AlertDescription>{error}</AlertDescription>
      </Alert>
    )
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-2xl font-bold">Traveler Reviews</h2>
          <p className="text-muted-foreground">
            {summary?.totalReviews || 0} reviews for {destinationName}
          </p>
        </div>

        <Button onClick={() => setShowAddReview(true)}>
          <MessageSquare className="h-4 w-4 mr-2" />
          Write a Review
        </Button>
      </div>

      {summary && (
        <Card>
          <CardHeader>
            <CardTitle>Review Summary</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col md:flex-row gap-6">
              <div className="md:w-1/4 flex flex-col items-center justify-center">
                <div className="text-5xl font-bold">{summary.averageRating.toFixed(1)}</div>
                <div className="flex mt-2">
                  {Array(5)
                    .fill(0)
                    .map((_, i) => (
                      <Star
                        key={i}
                        className={`h-5 w-5 ${
                          i < Math.round(summary.averageRating) ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    ))}
                </div>
                <div className="text-sm text-muted-foreground mt-1">Based on {summary.totalReviews} reviews</div>
              </div>

              <div className="md:w-2/4">
                <div className="space-y-2">
                  {[5, 4, 3, 2, 1].map((rating) => {
                    const percentage = summary.totalReviews
                      ? (summary.ratingDistribution[rating as 1 | 2 | 3 | 4 | 5] / summary.totalReviews) * 100
                      : 0

                    return (
                      <div key={rating} className="flex items-center gap-2">
                        <div className="flex items-center w-12">
                          <span>{rating}</span>
                          <Star className="h-4 w-4 ml-1 text-yellow-400 fill-yellow-400" />
                        </div>
                        <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                          <div className="h-full bg-yellow-400" style={{ width: `${percentage}%` }}></div>
                        </div>
                        <div className="w-12 text-right text-sm text-muted-foreground">
                          {summary.ratingDistribution[rating as 1 | 2 | 3 | 4 | 5]}
                        </div>
                      </div>
                    )
                  })}
                </div>
              </div>

              <div className="md:w-1/4 flex flex-col items-center justify-center">
                <div className="text-3xl font-bold">{Math.round(summary.recommendationPercentage)}%</div>
                <div className="text-sm text-muted-foreground text-center mt-1">
                  of travelers recommend this destination
                </div>
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1 relative">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search reviews..."
            className="pl-9"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        <div className="flex gap-2">
          <Tabs value={filter} onValueChange={setFilter} className="w-full md:w-auto">
            <TabsList>
              <TabsTrigger value="all">All</TabsTrigger>
              <TabsTrigger value="5">5 ★</TabsTrigger>
              <TabsTrigger value="4">4 ★</TabsTrigger>
              <TabsTrigger value="3">3 ★</TabsTrigger>
              <TabsTrigger value="2">2 ★</TabsTrigger>
              <TabsTrigger value="1">1 ★</TabsTrigger>
            </TabsList>
          </Tabs>

          <div className="relative">
            <Button variant="outline" className="flex items-center gap-2">
              <Filter className="h-4 w-4" />
              <span>Sort</span>
              {sort === "newest" ? <ChevronDown className="h-4 w-4" /> : <ChevronUp className="h-4 w-4" />}
            </Button>
            <div className="absolute right-0 mt-2 w-48 bg-background rounded-md shadow-lg z-10 border hidden group-hover:block">
              <div className="py-1">
                <button
                  className={`block px-4 py-2 text-sm w-full text-left hover:bg-muted ${
                    sort === "newest" ? "bg-muted" : ""
                  }`}
                  onClick={() => setSort("newest")}
                >
                  Newest first
                </button>
                <button
                  className={`block px-4 py-2 text-sm w-full text-left hover:bg-muted ${
                    sort === "oldest" ? "bg-muted" : ""
                  }`}
                  onClick={() => setSort("oldest")}
                >
                  Oldest first
                </button>
                <button
                  className={`block px-4 py-2 text-sm w-full text-left hover:bg-muted ${
                    sort === "highest" ? "bg-muted" : ""
                  }`}
                  onClick={() => setSort("highest")}
                >
                  Highest rating
                </button>
                <button
                  className={`block px-4 py-2 text-sm w-full text-left hover:bg-muted ${
                    sort === "lowest" ? "bg-muted" : ""
                  }`}
                  onClick={() => setSort("lowest")}
                >
                  Lowest rating
                </button>
                <button
                  className={`block px-4 py-2 text-sm w-full text-left hover:bg-muted ${
                    sort === "most_helpful" ? "bg-muted" : ""
                  }`}
                  onClick={() => setSort("most_helpful")}
                >
                  Most helpful
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {filteredReviews.length === 0 ? (
        <div className="text-center py-8">
          <p className="text-muted-foreground">No reviews found matching your criteria.</p>
        </div>
      ) : (
        <div className="space-y-6">
          {filteredReviews.map((review) => (
            <Card key={review.id}>
              <CardContent className="p-6">
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="md:w-1/4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-10 w-10 rounded-full overflow-hidden">
                        <Image
                          src={
                            review.userAvatar ||
                            `https://ui-avatars.com/api/?name=${encodeURIComponent(review.userName)}&background=random`
                          }
                          alt={review.userName}
                          fill
                          className="object-cover"
                        />
                      </div>
                      <div>
                        <div className="font-medium">{review.userName}</div>
                        {review.isVerified && (
                          <div className="flex items-center text-xs text-green-600">
                            <CheckCircle2 className="h-3 w-3 mr-1" />
                            Verified traveler
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="flex items-center mt-4 text-sm text-muted-foreground">
                      <Calendar className="h-4 w-4 mr-1" />
                      <span>{format(parseISO(review.date), "MMM d, yyyy")}</span>
                    </div>

                    {review.tags && review.tags.length > 0 && (
                      <div className="mt-4">
                        <div className="text-sm font-medium mb-1">Trip type:</div>
                        <div className="flex flex-wrap gap-1">
                          {review.tags.map((tag) => (
                            <Badge key={tag} variant="outline">
                              {tag}
                            </Badge>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="md:w-3/4">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center">
                        <div className="flex">
                          {Array(5)
                            .fill(0)
                            .map((_, i) => (
                              <Star
                                key={i}
                                className={`h-5 w-5 ${
                                  i < review.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                                }`}
                              />
                            ))}
                        </div>
                        <span className="ml-2 font-medium">{review.rating}/5</span>
                      </div>

                      <div className="flex items-center gap-4">
                        <Button variant="ghost" size="sm" className="text-muted-foreground">
                          <ThumbsUp className="h-4 w-4 mr-1" />
                          Helpful ({review.helpfulCount})
                        </Button>
                      </div>
                    </div>

                    <h3 className="text-lg font-semibold mt-2">{review.title}</h3>
                    <p className="mt-2">{review.content}</p>

                    {review.photos && review.photos.length > 0 && (
                      <div className="mt-4">
                        <div className="text-sm font-medium mb-2">Photos from this traveler</div>
                        <div className="flex gap-2 overflow-x-auto pb-2">
                          {review.photos.map((photo, index) => (
                            <div key={index} className="relative h-20 w-20 flex-shrink-0 rounded-md overflow-hidden">
                              <Image
                                src={photo || "/placeholder.svg"}
                                alt={`Photo ${index + 1}`}
                                fill
                                className="object-cover"
                              />
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      <Dialog open={showAddReview} onOpenChange={setShowAddReview}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Write a Review for {destinationName}</DialogTitle>
            <DialogDescription>Share your experience to help other travelers plan their trip.</DialogDescription>
          </DialogHeader>

          <div className="space-y-4 py-4">
            <div className="space-y-2">
              <Label>Your Rating</Label>
              <div className="flex">
                {Array(5)
                  .fill(0)
                  .map((_, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => setNewReview({ ...newReview, rating: i + 1 })}
                      className="p-1"
                    >
                      <Star
                        className={`h-8 w-8 ${
                          i < newReview.rating ? "text-yellow-400 fill-yellow-400" : "text-gray-300"
                        }`}
                      />
                    </button>
                  ))}
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-title">Review Title</Label>
              <Input
                id="review-title"
                placeholder="Summarize your experience"
                value={newReview.title}
                onChange={(e) => setNewReview({ ...newReview, title: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="review-content">Your Review</Label>
              <Textarea
                id="review-content"
                placeholder="Tell us about your experience..."
                rows={5}
                value={newReview.content}
                onChange={(e) => setNewReview({ ...newReview, content: e.target.value })}
              />
            </div>

            <div className="space-y-2">
              <Label>Trip Type</Label>
              <div className="flex flex-wrap gap-2">
                {["family", "solo", "couples", "business", "friends", "luxury", "budget"].map((tag) => (
                  <Badge
                    key={tag}
                    variant={newReview.tags.includes(tag) ? "default" : "outline"}
                    className="cursor-pointer"
                    onClick={() => handleTagToggle(tag)}
                  >
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>
          </div>

          <DialogFooter>
            <Button variant="outline" onClick={() => setShowAddReview(false)}>
              Cancel
            </Button>
            <Button onClick={handleAddReview} disabled={!newReview.title || !newReview.content}>
              Submit Review
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}

function ReviewsSkeleton() {
  return (
    <div className="space-y-6">
      <div className="flex justify-between">
        <Skeleton className="h-8 w-64" />
        <Skeleton className="h-10 w-32" />
      </div>

      <Skeleton className="h-48 w-full rounded-lg" />

      <div className="flex gap-4">
        <Skeleton className="h-10 flex-1" />
        <Skeleton className="h-10 w-64" />
      </div>

      {Array(3)
        .fill(0)
        .map((_, i) => (
          <Skeleton key={i} className="h-40 w-full rounded-lg" />
        ))}
    </div>
  )
}
