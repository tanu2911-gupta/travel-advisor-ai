"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Search, HelpCircle } from "lucide-react"

export default function FAQPage() {
  const [searchQuery, setSearchQuery] = useState("")

  const faqs = [
    {
      category: "General",
      questions: [
        {
          question: "What is AI Travel Planner?",
          answer:
            "AI Travel Planner is an innovative platform that uses artificial intelligence to create personalized travel itineraries based on your preferences, budget, and travel style. Our AI analyzes thousands of data points to recommend the best attractions, restaurants, and activities for your trip.",
        },
        {
          question: "Is AI Travel Planner free to use?",
          answer:
            "Yes, our basic itinerary generation service is completely free. We also offer premium features for a small fee, such as detailed restaurant recommendations, local transportation options, and the ability to book flights and accommodations directly through our platform.",
        },
        {
          question: "How accurate are the generated itineraries?",
          answer:
            "Our AI-generated itineraries are based on up-to-date information from various trusted sources. However, we recommend always checking the official websites of attractions and restaurants for the most current opening hours and prices before finalizing your plans.",
        },
      ],
    },
    {
      category: "Account & Profile",
      questions: [
        {
          question: "Do I need to create an account to use AI Travel Planner?",
          answer:
            "While you can generate basic itineraries without an account, creating a free account allows you to save your itineraries, track your expenses, and access your travel plans across multiple devices.",
        },
        {
          question: "How do I reset my password?",
          answer:
            "To reset your password, click on the 'Login' button, then select 'Forgot Password'. Enter your email address, and we'll send you instructions to create a new password.",
        },
        {
          question: "Can I delete my account?",
          answer:
            "Yes, you can delete your account at any time. Go to your Profile settings, scroll to the bottom, and click on 'Delete Account'. Please note that this action is irreversible and will permanently delete all your saved itineraries and data.",
        },
      ],
    },
    {
      category: "Itinerary Planning",
      questions: [
        {
          question: "How do I create a new itinerary?",
          answer:
            "To create a new itinerary, simply enter your destination, travel dates, and preferences on our homepage. Our AI will generate a personalized itinerary within seconds. You can then customize it further by adjusting filters for budget, interests, and travel style.",
        },
        {
          question: "Can I edit the generated itinerary?",
          answer:
            "After your itinerary is generated, you can add or remove activities, change the order of events, adjust timings, and more. Your itinerary is fully customizable to match your preferences.",
        },
        {
          question: "How far in advance should I plan my trip?",
          answer:
            "For the best experience, we recommend planning at least 2-3 weeks before your trip. This gives you enough time to book accommodations and popular attractions that might require advance reservations. However, our platform is also great for last-minute planning!",
        },
        {
          question: "Can I generate itineraries for multiple destinations?",
          answer:
            "Yes, you can create separate itineraries for each destination on your trip. In the future, we plan to add a multi-city trip feature that will allow you to plan a seamless journey across multiple destinations.",
        },
      ],
    },
    {
      category: "Features & Services",
      questions: [
        {
          question: "Can AI Travel Planner book flights and hotels?",
          answer:
            "Yes, we offer integration with major booking platforms to help you find and book flights, hotels, and activities directly through our service. This feature is available to all registered users.",
        },
        {
          question: "Does AI Travel Planner work offline?",
          answer:
            "Our web application requires an internet connection to generate new itineraries. However, once created, you can download your itinerary as a PDF to access it offline during your travels.",
        },
        {
          question: "Are there mobile apps available?",
          answer:
            "Currently, AI Travel Planner is available as a web application optimized for both desktop and mobile browsers. Native iOS and Android apps are under development and will be released soon.",
        },
        {
          question: "How does the expense tracker work?",
          answer:
            "Our expense tracker allows you to log all your travel expenses by category (accommodation, food, transportation, activities, etc.). You can set a budget for your trip and track your spending in real-time to stay within your financial limits.",
        },
      ],
    },
    {
      category: "Troubleshooting",
      questions: [
        {
          question: "What should I do if the itinerary generation fails?",
          answer:
            "If you encounter issues with itinerary generation, try refreshing the page and submitting your request again. If the problem persists, try using a different browser or clearing your cache. You can also contact our support team for assistance.",
        },
        {
          question: "Why can't I see images for some destinations?",
          answer:
            "If images aren't loading for certain destinations, it might be due to temporary connectivity issues or high server load. Try refreshing the page or generating the itinerary again later.",
        },
        {
          question: "How do I report a bug or suggest a feature?",
          answer:
            "We value your feedback! You can report bugs or suggest new features through our Contact page or by emailing support@aitravelplanner.com. Please provide as much detail as possible to help us understand and address your concerns.",
        },
      ],
    },
  ]

  // Filter FAQs based on search query
  const filteredFAQs =
    searchQuery.trim() === ""
      ? faqs
      : faqs
          .map((category) => ({
            ...category,
            questions: category.questions.filter(
              (q) =>
                q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
                q.answer.toLowerCase().includes(searchQuery.toLowerCase()),
            ),
          }))
          .filter((category) => category.questions.length > 0)

  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="text-center mb-12">
          <h1 className="text-4xl font-bold mb-4">Frequently Asked Questions</h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Find answers to common questions about AI Travel Planner and how to make the most of our services.
          </p>
        </div>

        {/* Search */}
        <div className="relative mb-12 max-w-xl mx-auto">
          <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search for questions..."
            className="pl-10"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
          />
        </div>

        {/* FAQ Accordions */}
        <div className="space-y-8">
          {filteredFAQs.length > 0 ? (
            filteredFAQs.map(
              (category, index) =>
                category.questions.length > 0 && (
                  <div key={index} className="space-y-4">
                    <h2 className="text-2xl font-bold">{category.category}</h2>
                    <Accordion type="single" collapsible className="w-full">
                      {category.questions.map((faq, faqIndex) => (
                        <AccordionItem key={faqIndex} value={`${index}-${faqIndex}`}>
                          <AccordionTrigger className="text-left">{faq.question}</AccordionTrigger>
                          <AccordionContent>
                            <p className="text-muted-foreground">{faq.answer}</p>
                          </AccordionContent>
                        </AccordionItem>
                      ))}
                    </Accordion>
                  </div>
                ),
            )
          ) : (
            <div className="text-center py-12">
              <HelpCircle className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
              <h3 className="text-xl font-semibold mb-2">No results found</h3>
              <p className="text-muted-foreground mb-6">
                We couldn't find any FAQs matching your search. Try different keywords or browse all categories.
              </p>
              <Button onClick={() => setSearchQuery("")}>Clear Search</Button>
            </div>
          )}
        </div>

        {/* Contact CTA */}
        <div className="mt-16 text-center p-8 bg-muted rounded-lg">
          <h2 className="text-2xl font-bold mb-4">Still have questions?</h2>
          <p className="text-muted-foreground mb-6 max-w-xl mx-auto">
            If you couldn't find the answer you were looking for, our support team is here to help.
          </p>
          <Button asChild size="lg">
            <Link href="/contact">Contact Us</Link>
          </Button>
        </div>
      </div>
    </main>
  )
}
