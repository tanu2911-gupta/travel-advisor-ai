import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Globe, Clock, Shield } from "lucide-react"
import { getDestinationImage } from "@/lib/images"

export default async function AboutPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 space-y-16">
        {/* Hero Section */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl md:text-5xl font-bold">About AI Travel Planner</h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We're revolutionizing travel planning with AI-powered personalized itineraries tailored to your preferences.
          </p>
        </div>

        {/* Mission Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <h2 className="text-3xl font-bold">Our Mission</h2>
            <p className="text-lg text-muted-foreground">
              At AI Travel Planner, we believe that planning your trip should be as enjoyable as the journey itself. Our
              mission is to eliminate the stress of travel planning by providing personalized, AI-generated itineraries
              that match your unique preferences, budget, and travel style.
            </p>
            <p className="text-lg text-muted-foreground">
              We're passionate about helping travelers discover new destinations, experience local cultures, and create
              unforgettable memories without the hassle of extensive research and planning.
            </p>
            <Button asChild size="lg" className="mt-4">
              <Link href="/destinations">Explore Destinations</Link>
            </Button>
          </div>
          <div className="relative h-80 rounded-lg overflow-hidden">
            <Image
              src={(await getDestinationImage("travel planning map journey")) || "/placeholder.svg"}
              alt="Our mission - people planning a trip with a map"
              fill
              className="object-cover"
            />
          </div>
        </div>

        {/* Values Section */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Our Values</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
              These core principles guide everything we do at AI Travel Planner.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Globe className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Personalization</h3>
                <p className="text-muted-foreground">
                  We believe every traveler is unique. Our AI creates itineraries tailored to your specific preferences,
                  interests, and travel style.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Clock className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Efficiency</h3>
                <p className="text-muted-foreground">
                  We save you countless hours of research and planning by generating comprehensive itineraries in
                  seconds.
                </p>
              </CardContent>
            </Card>

            <Card>
              <CardContent className="pt-6">
                <div className="rounded-full bg-primary/10 w-12 h-12 flex items-center justify-center mb-4">
                  <Shield className="h-6 w-6 text-primary" />
                </div>
                <h3 className="text-xl font-bold mb-2">Reliability</h3>
                <p className="text-muted-foreground">
                  Our recommendations are based on extensive data and continuously updated to ensure you receive
                  accurate and current information.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Team Section */}
        <div className="space-y-8">
          <div className="text-center">
            <h2 className="text-3xl font-bold">Our Team</h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto mt-4">
              Meet the passionate developers behind AI Travel Planner.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 max-w-3xl mx-auto">
            {[
              {
                name: "Bhoomi Singh",
                role: "Full Stack Developer",
                bio: "Strong technical skills in programming, database management, and web development. I am a quick learner with strong problem-solving abilities and a keen interest in developing real-world software solutions.",
                image:
                  "/images/bhoomi.jpg",
              },
              {
                name: "Tanisha Gupta",
                role: "Full Stack Developer",
                bio: "Skilled in frontend and backend development with hands-on experience in Flask APIs, React interfaces, and ML-based prediction systems. Focused on solving real-world problems through clean code and intelligent systems.",
                image:
                  "/images/tanisha.jpg",
              },
             {
                name: "Tiya Singh",
                role: "Full Stack Developer",
                bio: "Skilled in web development, database management, and building practical software solutions. I focus on problem-solving, logical thinking, and developing efficient, user-friendly applications.",
                image:
                  "/images/tiya.jpg",
              },

            ].map((member, index) => (
              <Card key={index}>
                <CardContent className="pt-6 text-center">
                  <div className="relative w-40 h-40 mx-auto rounded-full overflow-hidden mb-4 border-2 border-primary/20">
                    <Image src={member.image || "/placeholder.svg"} alt={member.name} fill className="object-cover" />
                  </div>
                  <h3 className="text-xl font-bold">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                  <p className="text-muted-foreground mt-2">{member.bio}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* CTA Section */}
        <div className="bg-muted rounded-lg p-8 text-center">
          <h2 className="text-2xl md:text-3xl font-bold mb-4">Ready to plan your next adventure?</h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-6">
            Let our AI create a personalized itinerary for your dream destination in seconds.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild size="lg">
              <Link href="/destinations">Explore Destinations</Link>
            </Button>
            <Button asChild size="lg" variant="outline">
              <Link href="/contact">Contact Us</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
