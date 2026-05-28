import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function TermsOfServicePage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Terms of Service</h1>
            <p className="text-muted-foreground mt-2">Last updated: March 15, 2024</p>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p>
              Please read these Terms of Service ("Terms") carefully before using the AI Travel Planner website and
              services.
            </p>

            <h2>Agreement to Terms</h2>
            <p>
              By accessing or using our platform, you agree to be bound by these Terms. If you disagree with any part of
              the Terms, you may not access the service.
            </p>

            <h2>Description of Service</h2>
            <p>
              AI Travel Planner provides an AI-powered travel planning platform that generates personalized itineraries
              and travel recommendations based on user preferences and inputs. Our services include but are not limited
              to itinerary generation, destination recommendations, and travel resource information.
            </p>

            <h2>User Accounts</h2>
            <p>
              When you create an account with us, you must provide accurate, complete, and current information. You are
              responsible for safeguarding the password and for all activities that occur under your account. You agree
              to notify us immediately of any unauthorized use of your account.
            </p>
            <p>
              We reserve the right to disable any user account if, in our opinion, you have violated any provision of
              these Terms.
            </p>

            <h2>User Content</h2>
            <p>
              Our service allows you to post, link, store, share, and otherwise make available certain information,
              text, or other material ("User Content"). You are responsible for the User Content that you post,
              including its legality, reliability, and appropriateness.
            </p>
            <p>
              By posting User Content, you grant us the right to use, modify, publicly perform, publicly display,
              reproduce, and distribute such content on and through our service. You retain any and all of your rights
              to any User Content you submit, post, or display on or through the service and you are responsible for
              protecting those rights.
            </p>

            <h2>Intellectual Property</h2>
            <p>
              The service and its original content (excluding User Content), features, and functionality are and will
              remain the exclusive property of AI Travel Planner and its licensors. The service is protected by
              copyright, trademark, and other laws of both the United States and foreign countries. Our trademarks and
              trade dress may not be used in connection with any product or service without the prior written consent of
              AI Travel Planner.
            </p>

            <h2>Limitation of Liability</h2>
            <p>
              In no event shall AI Travel Planner, nor its directors, employees, partners, agents, suppliers, or
              affiliates, be liable for any indirect, incidental, special, consequential, or punitive damages, including
              without limitation, loss of profits, data, use, goodwill, or other intangible losses, resulting from:
            </p>
            <ol>
              <li>Your access to or use of or inability to access or use the service;</li>
              <li>Any conduct or content of any third party on the service;</li>
              <li>Any content obtained from the service; and</li>
              <li>Unauthorized access, use, or alteration of your transmissions or content.</li>
            </ol>

            <h2>Disclaimer</h2>
            <p>
              Your use of the service is at your sole risk. The service is provided on an "AS IS" and "AS AVAILABLE"
              basis. The service is provided without warranties of any kind, whether express or implied, including, but
              not limited to, implied warranties of merchantability, fitness for a particular purpose, non-infringement,
              or course of performance.
            </p>
            <p>
              AI Travel Planner does not warrant that: (a) the service will function uninterrupted, secure, or available
              at any particular time or location; (b) any errors or defects will be corrected; (c) the service is free
              of viruses or other harmful components; or (d) the results of using the service will meet your
              requirements.
            </p>

            <h2>Governing Law</h2>
            <p>
              These Terms shall be governed and construed in accordance with the laws of India, without regard to its
              conflict of law provisions.
            </p>
            <p>
              Our failure to enforce any right or provision of these Terms will not be considered a waiver of those
              rights. If any provision of these Terms is held to be invalid or unenforceable by a court, the remaining
              provisions of these Terms will remain in effect.
            </p>

            <h2>Changes to Terms</h2>
            <p>
              We reserve the right, at our sole discretion, to modify or replace these Terms at any time. If a revision
              is material, we will provide at least 30 days' notice prior to any new terms taking effect. What
              constitutes a material change will be determined at our sole discretion.
            </p>
            <p>
              By continuing to access or use our service after any revisions become effective, you agree to be bound by
              the revised terms. If you do not agree to the new terms, you are no longer authorized to use the service.
            </p>

            <h2>Contact Us</h2>
            <p>If you have any questions about these Terms, please contact us at:</p>
            <p>
              Email: legal@aitravelplanner.com
              <br />
              Phone: +91 98765 43210
              <br />
              Address: 42 Jubilee Hills, Road No. 5, Hyderabad, Telangana 500033, India
            </p>
          </div>

          <div className="flex justify-center mt-8">
            <Button asChild variant="outline">
              <Link href="/">Return to Home</Link>
            </Button>
          </div>
        </div>
      </div>
    </main>
  )
}
