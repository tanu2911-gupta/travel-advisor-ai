"use client"

import { useEffect, useState } from "react"
import { useRouter, useSearchParams } from "next/navigation"
import Image from "next/image"
import Link from "next/link"
import { useAuth } from "@/contexts/auth-context"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Separator } from "@/components/ui/separator"
import { Alert, AlertDescription } from "@/components/ui/alert"
import { CreditCard, LogOut, MapPin, User } from "lucide-react"

export default function ProfilePage() {
  const { user, logout } = useAuth()
  const router = useRouter()
  const searchParams = useSearchParams()
  const [activeTab, setActiveTab] = useState("profile")

  // Check if user is logged in
  useEffect(() => {
    if (!user && typeof window !== "undefined") {
      router.push("/login?redirectTo=/profile")
    }
  }, [user, router])

  // Check if redirected from signup page
  const welcome = searchParams.get("welcome") === "true"

  // Handle logout
  const handleLogout = () => {
    logout()
    router.push("/")
  }

  if (!user) {
    return null // Don't render anything until we check if user is logged in
  }

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        {welcome && (
          <Alert className="mb-6 bg-green-50 text-green-800 dark:bg-green-900 dark:text-green-100">
            <AlertDescription>
              Welcome to AI Travel Planner! Your account has been created successfully.
            </AlertDescription>
          </Alert>
        )}

        <div className="flex flex-col md:flex-row gap-6">
          {/* User info card */}
          <Card className="md:w-1/3">
            <CardContent className="pt-6">
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-24 rounded-full overflow-hidden mb-4">
                  <Image
                    src={
                      user.avatar ||
                      `https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=random`
                    }
                    alt={user.name}
                    fill
                    className="object-cover"
                  />
                </div>
                <h2 className="text-xl font-bold">{user.name}</h2>
                <p className="text-sm text-muted-foreground">{user.email}</p>

                <Separator className="my-4" />

                <nav className="w-full space-y-1">
                  <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("profile")}>
                    <User className="mr-2 h-4 w-4" />
                    Profile
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("trips")}>
                    <MapPin className="mr-2 h-4 w-4" />
                    My Trips
                  </Button>
                  <Button variant="ghost" className="w-full justify-start" onClick={() => setActiveTab("payments")}>
                    <CreditCard className="mr-2 h-4 w-4" />
                    Payment Methods
                  </Button>
                  <Separator className="my-2" />
                  <Button
                    variant="ghost"
                    className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950"
                    onClick={handleLogout}
                  >
                    <LogOut className="mr-2 h-4 w-4" />
                    Logout
                  </Button>
                </nav>
              </div>
            </CardContent>
          </Card>

          {/* Content area */}
          <div className="md:w-2/3 space-y-6">
            {activeTab === "profile" && (
              <Card>
                <CardHeader>
                  <CardTitle>Profile Information</CardTitle>
                  <CardDescription>Manage your personal information</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Full Name</h3>
                      <p>{user.name}</p>
                    </div>
                    <div>
                      <h3 className="text-sm font-medium text-muted-foreground">Email</h3>
                      <p>{user.email}</p>
                    </div>
                  </div>

                  <Separator />

                  <div>
                    <h3 className="text-sm font-medium text-muted-foreground mb-2">Account Settings</h3>
                    <Button variant="outline" size="sm">
                      Edit Profile
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "trips" && (
              <Card>
                <CardHeader>
                  <CardTitle>My Trips</CardTitle>
                  <CardDescription>View and manage your upcoming and past trips</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You don't have any trips yet.</p>
                    <Button asChild>
                      <Link href="/destinations">Plan a Trip</Link>
                    </Button>
                  </div>
                </CardContent>
              </Card>
            )}

            {activeTab === "payments" && (
              <Card>
                <CardHeader>
                  <CardTitle>Payment Methods</CardTitle>
                  <CardDescription>Manage your payment methods</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="text-center py-8">
                    <p className="text-muted-foreground mb-4">You don't have any payment methods saved.</p>
                    <Button variant="outline">Add Payment Method</Button>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
