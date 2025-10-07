"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function PrivacyPage() {
  const { isConnected } = useWallet()
  const router = useRouter()

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  if (!isConnected) {
    return null
  }

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
          <div className="bg-card border border-border rounded-2xl p-8 space-y-6">
            <h1 className="text-3xl font-bold">Privacy Policy</h1>

            <p className="text-sm text-muted-foreground">Last updated: January 2025</p>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Information We Collect</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We collect your wallet address when you connect to our platform. We do not collect personal
                  information such as names, emails, or phone numbers unless you voluntarily provide them.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">How We Use Your Information</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Your wallet address is used to identify you on the platform, associate your posts and interactions,
                  and distribute rewards. We do not sell or share your information with third parties.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Data Storage</h2>
                <p className="text-muted-foreground leading-relaxed">
                  All posts and interactions are stored on the blockchain, ensuring transparency and immutability. Your
                  data is decentralized and not controlled by any single entity.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Cookies and Tracking</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We use minimal cookies to maintain your session and improve user experience. We do not use tracking
                  cookies for advertising purposes.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Your Rights</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You have the right to disconnect your wallet at any time. You can request deletion of your data,
                  though blockchain records are immutable by nature.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Security</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We implement industry-standard security measures to protect your data. However, no method of
                  transmission over the internet is 100% secure.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Changes to This Policy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may update this privacy policy from time to time. We will notify users of any significant changes
                  through the platform.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Contact Us</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you have questions about this privacy policy, please contact us through our community channels.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
