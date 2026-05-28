import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function PrivacyPolicyPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Privacy Policy</h1>
            <p className="text-muted-foreground mt-2">Last updated: November 15, 2025</p>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p>
              At AI Travel Planner, we take your privacy seriously. This Privacy Policy explains how we collect, use,
              disclose, and safeguard your information when you visit our website and use our services.
            </p>

            <h2>Information We Collect</h2>
            <p>We may collect information about you in a variety of ways including:</p>
            <ul>
              <li>
                <strong>Personal Data:</strong> Voluntarily provided information which may include your name, email
                address, and other contact information when you register for an account, sign up for our newsletter, or
                use our services.
              </li>
              <li>
                <strong>Travel Preferences:</strong> Information about your travel preferences, interests, and
                requirements that you provide when using our itinerary planning services.
              </li>
              <li>
                <strong>Usage Data:</strong> Information our servers automatically collect when you access our platform,
                such as your IP address, browser type, operating system, access times, and the pages you have viewed.
              </li>
              <li>
                <strong>Cookies and Tracking Technologies:</strong> We may use cookies and similar tracking technologies
                to track activity on our platform and hold certain information.
              </li>
            </ul>

            <h2>How We Use Your Information</h2>
            <p>We may use the information we collect about you for various purposes, including to:</p>
            <ul>
              <li>Create and manage your account</li>
              <li>Provide and maintain our services</li>
              <li>Generate personalized travel itineraries and recommendations</li>
              <li>Respond to your inquiries and provide customer support</li>
              <li>Send you updates, administrative messages, and marketing communications</li>
              <li>Monitor and analyze usage patterns and trends</li>
              <li>Improve our website, products, and services</li>
              <li>Protect against unauthorized access to our systems and detect fraudulent activities</li>
            </ul>

            <h2>Disclosure of Your Information</h2>
            <p>We may share information we have collected about you in certain situations, including:</p>
            <ul>
              <li>
                <strong>Business Transfers:</strong> If we are involved in a merger, acquisition, or sale of all or a
                portion of our assets, your information may be transferred as part of that transaction.
              </li>
              <li>
                <strong>Third-Party Service Providers:</strong> We may share your information with third-party service
                providers who perform services on our behalf, such as payment processing, data analysis, email delivery,
                and hosting services.
              </li>
              <li>
                <strong>Legal Requirements:</strong> We may disclose your information where required to do so by law or
                in response to valid requests by public authorities.
              </li>
            </ul>

            <h2>Security of Your Information</h2>
            <p>
              We use administrative, technical, and physical security measures to protect your personal information.
              While we have taken reasonable steps to secure the information you provide to us, please be aware that no
              security measures are perfect or impenetrable, and we cannot guarantee the security of your information.
            </p>

            <h2>Your Rights</h2>
            <p>
              Depending on your location, you may have certain rights regarding your personal information, including:
            </p>
            <ul>
              <li>The right to access personal information we hold about you</li>
              <li>The right to request correction of inaccurate information</li>
              <li>The right to request deletion of your information</li>
              <li>The right to object to processing of your information</li>
              <li>The right to data portability</li>
              <li>The right to withdraw consent</li>
            </ul>

            <h2>Children's Privacy</h2>
            <p>
              Our services are not intended for individuals under the age of 16. We do not knowingly collect personal
              information from children under 16. If you are a parent or guardian and believe your child has provided us
              with personal information, please contact us.
            </p>

            <h2>Changes to This Privacy Policy</h2>
            <p>
              We may update our Privacy Policy from time to time. We will notify you of any changes by posting the new
              Privacy Policy on this page and updating the "Last updated" date. You are advised to review this Privacy
              Policy periodically for any changes.
            </p>

            <h2>Contact Us</h2>
            <p>If you have questions or concerns about this Privacy Policy, please contact us at:</p>
            <p>
              Email: privacy@aitravelplanner.com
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
