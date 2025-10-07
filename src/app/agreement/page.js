"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function AgreementPage() {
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
            <h1 className="text-3xl font-bold">User Agreement</h1>

            <p className="text-sm text-muted-foreground">Last updated: January 2025</p>

            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-2">Acceptance of Terms</h2>
                <p className="text-muted-foreground leading-relaxed">
                  By connecting your wallet and using Web3 Social, you agree to be bound by this User Agreement and all
                  applicable laws and regulations.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">User Responsibilities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You are responsible for maintaining the security of your wallet and for all activities that occur
                  under your account. You agree to use the platform in compliance with all community rules and
                  applicable laws.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Content Ownership</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You retain ownership of the content you post. By posting content, you grant Web3 Social a
                  non-exclusive license to display and distribute your content on the platform.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Prohibited Activities</h2>
                <p className="text-muted-foreground leading-relaxed">
                  You may not use the platform to post illegal content, spam, malware, or engage in activities that harm
                  other users or the platform. Violation may result in account suspension or termination.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Rewards and Payments</h2>
                <p className="text-muted-foreground leading-relaxed">
                  ETH rewards are distributed based on post engagement. We reserve the right to modify reward structures
                  with notice. Rewards are subject to platform rules and verification.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Disclaimer of Warranties</h2>
                <p className="text-muted-foreground leading-relaxed">
                  The platform is provided {"'as is'"} without warranties of any kind. We do not guarantee uninterrupted
                  access or error-free operation.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Limitation of Liability</h2>
                <p className="text-muted-foreground leading-relaxed">
                  Web3 Social shall not be liable for any indirect, incidental, or consequential damages arising from
                  your use of the platform.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Modifications</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We reserve the right to modify this agreement at any time. Continued use of the platform after changes
                  constitutes acceptance of the modified terms.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Termination</h2>
                <p className="text-muted-foreground leading-relaxed">
                  We may terminate or suspend your access to the platform at any time for violations of this agreement
                  or for any other reason at our discretion.
                </p>
              </div>

              <div>
                <h2 className="text-xl font-semibold mb-2">Governing Law</h2>
                <p className="text-muted-foreground leading-relaxed">
                  This agreement is governed by applicable laws. Any disputes shall be resolved through arbitration.
                </p>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
