"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function RulesPage() {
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
            <h1 className="text-3xl font-bold">Community Rules</h1>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">1. Be Respectful</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Treat all community members with respect. No harassment, hate speech, or personal attacks will be
                  tolerated.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">2. No Spam</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Do not post repetitive content, advertisements, or irrelevant links. Quality over quantity.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">3. Original Content</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Share original content or properly credit sources. Plagiarism is not allowed.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">4. Stay On Topic</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Keep posts relevant to Web3, blockchain, and community interests.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">5. No Illegal Content</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Do not post content that violates laws or promotes illegal activities.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">6. Protect Privacy</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Do not share personal information of others without consent.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">7. Report Violations</h2>
                <p className="text-muted-foreground leading-relaxed">
                  If you see content that violates these rules, please report it to moderators.
                </p>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="text-sm text-muted-foreground">
                  Violation of these rules may result in content removal, temporary suspension, or permanent ban from
                  the platform.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
