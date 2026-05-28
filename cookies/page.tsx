import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function CookiePolicyPage() {
  return (
    <main className="min-h-screen py-12">
      <div className="container mx-auto px-4 max-w-4xl">
        <div className="space-y-8">
          <div>
            <h1 className="text-3xl font-bold">Cookie Policy</h1>
            <p className="text-muted-foreground mt-2">Last updated: March 15, 2024</p>
          </div>

          <div className="prose prose-gray dark:prose-invert max-w-none">
            <p>
              This Cookie Policy explains how AI Travel Planner ("we", "us", or "our") uses cookies and similar
              technologies on our website. This policy is designed to help you understand what cookies are, how we use
              them, and the choices you have regarding their use.
            </p>

            <h2>What Are Cookies</h2>
            <p>
              Cookies are small text files that are stored on your device (computer, tablet, or mobile) when you visit a
              website. Cookies are widely used to make websites work more efficiently and provide information to the
              website owners. They enhance user experience by remembering your preferences and enabling certain website
              features.
            </p>

            <h2>Types of Cookies We Use</h2>
            <p>We use the following types of cookies on our website:</p>

            <h3>Essential Cookies</h3>
            <p>
              These cookies are necessary for the website to function properly. They enable core functionality such as
              security, network management, and account access. You may disable these by changing your browser settings,
              but this may affect how the website functions.
            </p>

            <h3>Analytical/Performance Cookies</h3>
            <p>
              These cookies allow us to recognize and count the number of visitors and see how visitors move around our
              website when they are using it. This helps us improve the way our website works, for example, by ensuring
              that users find what they are looking for easily.
            </p>

            <h3>Functionality Cookies</h3>
            <p>
              These cookies are used to recognize you when you return to our website. This enables us to personalize our
              content for you, greet you by name, and remember your preferences (for example, your choice of language or
              region).
            </p>

            <h3>Targeting Cookies</h3>
            <p>
              These cookies record your visit to our website, the pages you have visited, and the links you have
              followed. We use this information to make our website and the advertising displayed on it more relevant to
              your interests. We may also share this information with third parties for this purpose.
            </p>

            <h2>Third-Party Cookies</h2>
            <p>
              In addition to our own cookies, we may also use various third-party cookies to report usage statistics of
              the service, deliver advertisements on and through the service, and so on. These cookies may be placed by:
            </p>
            <ul>
              <li>Analytics providers (such as Google Analytics)</li>
              <li>Advertising networks</li>
              <li>Social media platforms</li>
              <li>Content delivery services</li>
            </ul>

            <h2>How to Control Cookies</h2>
            <p>
              Most web browsers allow you to control cookies through their settings preferences. However, if you limit
              the ability of websites to set cookies, you may worsen your overall user experience, since it will no
              longer be personalized to you. It may also stop you from saving customized settings like login
              information.
            </p>
            <p>To manage your cookie preferences, you can:</p>
            <ul>
              <li>
                <strong>Browser Settings:</strong> Most browsers allow you to refuse to accept cookies and to delete
                cookies. The methods for doing so vary from browser to browser, and from version to version.
              </li>
              <li>
                <strong>Cookie Management Tools:</strong> Some browsers provide detailed cookie management tools that
                allow for more granular control.
              </li>
              <li>
                <strong>Opt-Out Pages:</strong> Many advertising networks offer you a way to opt out of targeted
                advertising.
              </li>
            </ul>

            <h2>What Happens If You Disable Cookies</h2>
            <p>
              If you disable or decline cookies, please note that some parts of the website may not function properly or
              at all. For example, you may not be able to log in, save your preferences, or use some of our interactive
              features.
            </p>

            <h2>Changes to This Cookie Policy</h2>
            <p>
              We may update our Cookie Policy from time to time. We will notify you of any changes by posting the new
              Cookie Policy on this page and updating the "Last updated" date.
            </p>
            <p>
              You are advised to review this Cookie Policy periodically for any changes. Changes to this Cookie Policy
              are effective when they are posted on this page.
            </p>

            <h2>Contact Us</h2>
            <p>If you have any questions about our Cookie Policy, please contact us at:</p>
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
