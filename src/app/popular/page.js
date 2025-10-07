"use client"

import { useWallet } from "@/lib/wallet-context"
import { useRouter } from "next/navigation"
import { useEffect } from "react"
import { usePosts } from "@/lib/posts-context"
import { PostCard } from "@/components/post-card"
import { NavHeader } from "@/components/nav-header"
import { Sidebar } from "@/components/sidebar"

export default function PopularPage() {
  const { isConnected } = useWallet()
  const router = useRouter()
  const { posts } = usePosts()

  useEffect(() => {
    if (!isConnected) {
      router.push("/")
    }
  }, [isConnected, router])

  if (!isConnected) {
    return null
  }

  // Sort posts by likes in descending order
  const popularPosts = [...posts].sort((a, b) => b.likes - a.likes)

  return (
    <div className="min-h-screen bg-background">
      <NavHeader />

      <div className="flex">
        <Sidebar />

        <main className="flex-1 max-w-3xl mx-auto px-4 py-8">
          <div className="mb-8">
            <h2 className="text-2xl font-bold mb-2">Popular Posts</h2>
            <p className="text-muted-foreground">Posts sorted by number of likes</p>
          </div>

          {popularPosts.length === 0 ? (
            <div className="bg-card border border-border rounded-2xl p-12 text-center">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-muted mb-4">
                <svg className="w-8 h-8 text-muted-foreground" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6"
                  />
                </svg>
              </div>
              <h3 className="text-lg font-semibold mb-2">No posts yet</h3>
              <p className="text-muted-foreground text-balance">There are no posts to display</p>
            </div>
          ) : (
            <div className="space-y-4">
              {popularPosts.map((post) => (
                <PostCard key={post.id} post={post} />
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  )
}
