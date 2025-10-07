"use client"

import { useWallet } from "@/lib/wallet-context"
import { usePosts } from "@/lib/posts-context"
import { useRouter, useParams } from "next/navigation"
import { useEffect } from "react"
import { Button } from "@/components/ui/button"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"
import { PostCard } from "@/components/post-card"
import Link from "next/link"

export default function UserProfilePage() {
  const { address: currentUserAddress, isConnected, getProfileByAddress } = useWallet()
  const { posts } = usePosts()
  const router = useRouter()
  const params = useParams()
  const profileAddress = params.address

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  if (!isConnected) {
    return null
  }

  const isOwnProfile = currentUserAddress === profileAddress
  const userProfile = getProfileByAddress(profileAddress)
  const displayName = userProfile.nickname || "Anonymous User"

  // Calculate user stats
  const userPosts = posts.filter((post) => post.walletAddress === profileAddress)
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
          </div>

          {/* Profile Header - Removed wallet address display */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-6">
            <div className="flex items-start gap-4">
              <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center flex-shrink-0">
                <svg className="w-8 h-8 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                  />
                </svg>
              </div>
              <div className="flex-1">
                <h2 className="text-2xl font-bold mb-3">{displayName}</h2>
                {userProfile.bio && <p className="text-foreground leading-relaxed">{userProfile.bio}</p>}
              </div>
              {isOwnProfile && (
                <Link href="/settings">
                  <Button variant="outline" size="sm">
                    Edit Profile
                  </Button>
                </Link>
              )}
            </div>
          </div>

          {/* Stats Section - Show different stats based on own vs other profile */}
          <div className="bg-card border border-border rounded-2xl p-6 mb-6">
            <h3 className="text-lg font-semibold mb-4">{isOwnProfile ? "Your Stats" : "Stats"}</h3>
            <div className={`grid ${isOwnProfile ? "grid-cols-3" : "grid-cols-2"} gap-4`}>
              <div className="bg-muted/50 rounded-xl p-4">
                <p className="text-sm text-muted-foreground mb-1">Total Posts</p>
                <p className="text-2xl font-bold">{userPosts.length}</p>
              </div>
              {isOwnProfile && (
                <div className="bg-muted/50 rounded-xl p-4">
                  <p className="text-sm text-muted-foreground mb-1">Total Likes</p>
                  <p className="text-2xl font-bold">{totalLikes}</p>
                </div>
              )}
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
          </div>

          {/* User Posts */}
          <div>
            <h3 className="text-lg font-semibold mb-4">{isOwnProfile ? "Your Posts" : `Posts by ${displayName}`}</h3>
            {userPosts.length === 0 ? (
              <div className="bg-card border border-border rounded-2xl p-12 text-center">
                <p className="text-muted-foreground">
                  {isOwnProfile ? "You haven't created any posts yet." : "This user hasn't created any posts yet."}
                </p>
                {isOwnProfile && (
                  <Link href="/create">
                    <Button className="mt-4">Create Your First Post</Button>
                  </Link>
                )}
              </div>
            ) : (
              <div className="space-y-4">
                {userPosts.map((post) => (
                  <PostCard key={post.id} post={post} />
                ))}
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  )
}
