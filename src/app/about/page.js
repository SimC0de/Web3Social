"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function AboutPage() {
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
            <h1 className="text-3xl font-bold">About Web3 Social</h1>

            <div className="space-y-4 text-muted-foreground leading-relaxed">
              <p>
                Web3 Social is a decentralized social platform that empowers users to connect, share, and earn rewards
                through community engagement.
              </p>

              <p>
                Built on blockchain technology, our platform ensures transparency, ownership, and fair rewards for
                content creators and active community members.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">Our Mission</h2>
              <p>
                To create a social platform where users truly own their content and are rewarded for their contributions
                to the community.
              </p>

              <h2 className="text-xl font-semibold text-foreground pt-4">How It Works</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Connect your Web3 wallet to get started</li>
                <li>Create and share posts with the community</li>
                <li>Engage with content through likes and comments</li>
                <li>Earn ETH rewards when your posts reach 1000 likes</li>
              </ul>

              <h2 className="text-xl font-semibold text-foreground pt-4">Features</h2>
              <ul className="list-disc list-inside space-y-2">
                <li>Wallet-based authentication</li>
                <li>Create and share posts</li>
                <li>Like and comment on posts</li>
                <li>Track your ETH earnings</li>
                <li>Discover popular content</li>
              </ul>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
