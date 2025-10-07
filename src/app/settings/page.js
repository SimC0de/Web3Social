"use client"

import { useWallet } from "@/lib/wallet-context"
import { usePosts } from "@/lib/posts-context"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"
import { truncateAddress } from "@/lib/utils"
import Link from "next/link"

export default function SettingsPage() {
  const { address, isConnected, disconnect, profile, updateProfile } = useWallet()
  const { posts } = usePosts()
  const router = useRouter()
  const [nickname, setNickname] = useState(profile.nickname)
  const [bio, setBio] = useState(profile.bio)
  const [isSaving, setIsSaving] = useState(false)

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  useEffect(() => {
    setNickname(profile.nickname)
    setBio(profile.bio)
  }, [profile])

  if (!isConnected) {
    return null
  }

  const handleLogout = () => {
    disconnect()
    router.push("/")
  }

  const handleSaveProfile = () => {
    setIsSaving(true)
    updateProfile({ nickname, bio })
    setTimeout(() => setIsSaving(false), 500)
  }

  // Calculate user stats
  const userPosts = posts.filter((post) => post.walletAddress === address)
  const totalLikes = userPosts.reduce((sum, post) => sum + post.likes, 0)
  const eligiblePosts = userPosts.filter((post) => post.likes >= 1000)
  const totalEthEarned = eligiblePosts.length * 0.1

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
          <div className="mb-8">
            <Link href="/feed">
              <Button variant="ghost" size="sm" className="mb-4">
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                </svg>
                Back to Feed
              </Button>
            </Link>
            <h2 className="text-2xl font-bold mb-2">Settings</h2>
            <p className="text-muted-foreground">Manage your account and view your stats</p>
          </div>

          <div className="space-y-6">
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Profile</h3>
              <div className="space-y-4">
                <div>
                  <label htmlFor="nickname" className="text-sm font-medium mb-2 block">
                    Nickname
                  </label>
                  <Input
                    id="nickname"
                    placeholder="Enter your nickname"
                    value={nickname}
                    onChange={(e) => setNickname(e.target.value)}
                    maxLength={50}
                  />
                </div>
                <div>
                  <label htmlFor="bio" className="text-sm font-medium mb-2 block">
                    Bio
                  </label>
                  <Textarea
                    id="bio"
                    placeholder="Tell us about yourself..."
                    value={bio}
                    onChange={(e) => setBio(e.target.value)}
                    maxLength={200}
                    className="min-h-[100px] resize-none"
                  />
                  <p className="text-xs text-muted-foreground mt-1">{bio.length}/200 characters</p>
                </div>
                <Button onClick={handleSaveProfile} disabled={isSaving}>
                  {isSaving ? "Saving..." : "Save Profile"}
                </Button>
              </div>
            </div>

            {/* Account Section */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Account</h3>
              <div className="space-y-4">
                <div>
                  <p className="text-sm text-muted-foreground mb-1">Wallet Address</p>
                  <div className="flex items-center gap-3">
                    <p className="font-mono text-sm font-medium bg-muted px-3 py-2 rounded-lg flex-1">
                      {truncateAddress(address || "")}
                    </p>
                    <Button variant="outline" size="sm" onClick={() => navigator.clipboard.writeText(address || "")}>
                      Copy
                    </Button>
                  </div>
                </div>
              </div>
            </div>

            {/* Stats Section */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Your Stats</h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Posts</p>
                  <p className="text-2xl font-bold">{userPosts.length}</p>
                </div>
                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
                  <p className="text-2xl font-bold">{totalLikes}</p>
                </div>
                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-1">Eligible Posts</p>
                  <p className="text-2xl font-bold">{eligiblePosts.length}</p>
                </div>
                <div className="bg-primary/10 border border-primary/20 rounded-xl p-4">
                  <p className="text-sm text-primary mb-1">ETH Earned</p>
                  <div className="flex items-center gap-1">
                    <svg className="w-4 h-4 text-primary" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M11.944 17.97L4.58 13.62 11.943 24l7.37-10.38-7.372 4.35h.003zM12.056 0L4.69 12.223l7.365 4.354 7.365-4.35L12.056 0z" />
                    </svg>
                    <p className="text-2xl font-bold text-primary">{totalEthEarned.toFixed(2)}</p>
                  </div>
                </div>
              </div>
              {eligiblePosts.length > 0 && (
                <div className="mt-4 p-4 bg-primary/5 border border-primary/20 rounded-xl">
                  <p className="text-sm text-muted-foreground">
                    You have {eligiblePosts.length} post{eligiblePosts.length !== 1 ? "s" : ""} eligible for ETH
                    rewards! Each post with 1000+ likes earns 0.1 ETH.
                  </p>
                </div>
              )}
            </div>

            {/* Logout Section */}
            <div className="bg-card border border-border rounded-2xl p-6">
              <h3 className="text-lg font-semibold mb-4">Disconnect</h3>
              <p className="text-sm text-muted-foreground mb-4">
                Disconnect your wallet to log out of the app. You can reconnect anytime.
              </p>
              <Button variant="destructive" onClick={handleLogout}>
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
                  />
                </svg>
                Disconnect Wallet
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}
